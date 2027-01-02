import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import ts from 'typescript';
import { slugify } from './slugify.mjs';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const site = resolve(root, 'apps/docs');
const read = path => readFile(resolve(root, path), 'utf8');
const json = async path => JSON.parse(await read(path));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const outputs = new Map();
const staleOutputs = [];
const emit = (path, text) => outputs.set(path, text);
const sourceLinks = new Set();
const referenceOnlySources = new Map();
const hashesThisSite = new Map([['upstream/krds/manifest.json', { download: 'catalog/components.json', label: '컴포넌트 출처 기록' }]]);
const linkTarget = path => {
  const file = path.replace(/:\d+$/, '');
  if (hashesThisSite.has(file)) return hashesThisSite.get(file);
  if (referenceOnlySources.has(file)) return { href: referenceOnlySources.get(file) };
  if (file.endsWith('.html') && !file.startsWith('LICENSES/')) throw new Error(`Raw HTML requires a reference-only URL mapping: ${file}`);
  return { download: file };
};
const publish = path => { const { download } = linkTarget(path); if (download) sourceLinks.add(download); };
const link = (path, label = path) => {
  const target = linkTarget(path);
  publish(path);
  return `[${target.label ?? label}](${target.href ?? `/sources/${target.download}.txt`})`;
};
const markdownLink = /\[([^\]]+)\]\(([^)]+)\)/g;
const isWebOrAnchor = target => /^(?:https?:|#)/.test(target);
const localLinkTargets = text => [...text.matchAll(markdownLink)].map(([, , target]) => target).filter(target => !isWebOrAnchor(target));
const code = (text, language = 'ts') => `\n\`\`\`${language}\n${text.trim()}\n\`\`\`\n`;
const safeProse = text => text.split(/(`[^`]*`)/g).map((part, index) => index % 2 ? part : part.replaceAll('<', '&lt;')).join('');
const sourceInputs = new Map();
const trackedRead = async path => {
  const bytes = await read(path);
  const record = { path, bytes: Buffer.byteLength(bytes), sha256: hash(bytes) };
  if (sourceInputs.has(path) && sourceInputs.get(path).sha256 !== record.sha256) throw new Error(`Input changed within documentation generation: ${path}`);
  sourceInputs.set(path, record);
  return bytes;
};
const trackedJson = async path => JSON.parse(await trackedRead(path));
const declarationCheckpoint = await trackedJson('apps/docs/declaration-checkpoint.json');
if (declarationCheckpoint.kind !== 'historical-declaration-checkpoint' || declarationCheckpoint.currentCandidate !== false) throw new Error('Invalid declaration checkpoint scope');
const frozenDeclarations = new Map();
for (const record of declarationCheckpoint.records) {
  if (record.checkpointPath !== `apps/docs/public/sources/${record.sourcePath}.txt`) throw new Error('Invalid declaration snapshot destination');
  const bytes = await trackedRead(record.checkpointPath);
  if (Buffer.byteLength(bytes) !== record.bytes || hash(bytes) !== record.sha256) throw new Error(`Historical declaration snapshot changed: ${record.checkpointPath}`);
  frozenDeclarations.set(record.sourcePath, bytes);
}
const frameworks = (await trackedJson('compatibility/frameworks.json')).frameworks;
const catalog = await trackedJson('catalog/components.json');
const coverage = await trackedJson('catalog/coverage.json');
const stories = await trackedJson('catalog/full-catalog-stories.json');
const web = catalog.components.filter(component => component.webApplicable);
const summaries = (await trackedJson('catalog/component-summaries.json')).summaries;
for (const component of web) if (!summaries[component.id]?.trim()) throw new Error(`Missing component summary: ${component.id}`);
for (const component of catalog.components) referenceOnlySources.set(component.source.localPath, component.canonicalUrl);
if (existsSync(resolve(root, 'docs/patterns/evidence/sources.json'))) {
  const patterns = await trackedJson('docs/patterns/evidence/sources.json');
  for (const source of patterns.sources) referenceOnlySources.set(source.localPath, source.url);
}
const declarations = new Map();
for (const path of ['packages/contracts/src/full-catalog.ts', 'packages/contracts/src/types.ts']) {
  const content = await trackedRead(path);
  const file = ts.createSourceFile(path, content, ts.ScriptTarget.Latest, true);
  for (const node of file.statements) if (node.name && (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node))) declarations.set(node.name.text, { node, file, path });
}
const intersectedBases = node => ts.isTypeAliasDeclaration(node) && ts.isIntersectionTypeNode(node.type) ? node.type.types.filter(ts.isTypeReferenceNode).map(part => part.typeName.text) : [];
const barredByUnionVariant = member => member.type.kind === ts.SyntaxKind.NeverKeyword;
const semanticContract = name => {
  const seen = new Set();
  const flattened = new Set();
  const collect = (key, inherited = false) => {
    if (inherited) flattened.add(key);
    if (seen.has(key) || !declarations.has(key)) return;
    seen.add(key);
    const { node } = declarations.get(key);
    const visit = child => {
      if (ts.isTypeReferenceNode(child) && ts.isIdentifier(child.typeName)) collect(child.typeName.text);
      if (ts.isExpressionWithTypeArguments(child) && ts.isIdentifier(child.expression)) collect(child.expression.text, true);
      ts.forEachChild(child, visit);
    };
    if (inherited) for (const base of intersectedBases(node)) collect(base, true);
    visit(node);
  };
  collect(`${name}Contract`, true);
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
  return [...seen].filter(key => !flattened.has(key)).map(key => { const { node, file } = declarations.get(key); return printer.printNode(ts.EmitHint.Unspecified, node, file); }).join('\n\n');
};
const typeAcrossVariants = types => {
  const distinct = [...new Set(types)].join(' | ').replace(/^(true \| false|false \| true)$/, 'boolean').split(' | ');
  const subsumed = type => (/^['`]/.test(type) && distinct.includes('string')) || (['true', 'false'].includes(type) && distinct.includes('boolean'));
  return distinct.filter(type => !subsumed(type)).join(' | ');
};
const mergeUnionVariants = variants => {
  const merged = new Map();
  for (const name of new Set(variants.flatMap(variant => [...variant.keys()]))) {
    const accepted = variants.map(variant => variant.get(name)).filter(property => property && !property.barred);
    merged.set(name, accepted.length === 0 ? { barred: true } : { ...accepted[0], required: accepted.length === variants.length && accepted.every(property => property.required), type: typeAcrossVariants(accepted.map(property => property.type)) });
  }
  return merged;
};
const semanticProperties = name => {
  const propertiesOf = (key, substitutions = {}) => {
    const declaration = declarations.get(key);
    if (!declaration) return new Map();
    const { node, file } = declaration;
    const substitute = text => Object.entries(substitutions).reduce((value, [parameter, argument]) => value.replace(new RegExp(`\\b${parameter}\\b`, 'g'), argument), text);
    const ofBase = (baseName, typeArguments) => {
      const parameters = declarations.get(baseName)?.node.typeParameters ?? [];
      return propertiesOf(baseName, Object.fromEntries(parameters.map((parameter, index) => [parameter.name.text, substitute(typeArguments?.[index]?.getText(file) ?? parameter.name.text)])));
    };
    const ofMembers = members => new Map(members
      .filter(member => ts.isPropertySignature(member) && member.name && member.type)
      .map(member => [member.name.getText(file), barredByUnionVariant(member) ? { barred: true } : { required: !member.questionToken, type: substitute(member.type.getText(file)).replaceAll('\n', ' '), event: /^on[A-Z]/.test(member.name.getText(file)) }]));
    const intersect = parts => new Map(parts.flatMap(part => [...part]));
    const ofType = type => {
      if (ts.isParenthesizedTypeNode(type)) return ofType(type.type);
      if (ts.isIntersectionTypeNode(type)) return intersect(type.types.map(ofType));
      if (ts.isUnionTypeNode(type)) return mergeUnionVariants(type.types.map(ofType));
      if (ts.isTypeLiteralNode(type)) return ofMembers(type.members);
      if (ts.isTypeReferenceNode(type) && type.typeName.getText(file) === 'Omit') {
        const [source, keys] = type.typeArguments;
        const omitted = (ts.isUnionTypeNode(keys) ? keys.types : [keys]).map(key => key.literal.text);
        return new Map([...ofType(source)].filter(([name]) => !omitted.includes(name)));
      }
      if (ts.isTypeReferenceNode(type)) return ofBase(type.typeName.getText(file), type.typeArguments);
      throw new Error(`${key}: unsupported contract type ${type.getText(file)}`);
    };
    if (ts.isTypeAliasDeclaration(node)) return ofType(node.type);
    const bases = (node.heritageClauses ?? []).flatMap(clause => clause.types).map(base => ofBase(base.expression.getText(file), base.typeArguments));
    return intersect([...bases, ofMembers(node.members)]);
  };
  return [...propertiesOf(`${name}Contract`).entries()].filter(([, property]) => !property.barred);
};
const frameworkLabel = { react: 'React', solid: 'SolidJS', svelte: 'Svelte', vue: 'Vue', lit: 'Lit', qwik: 'Qwik', angular: 'Angular' };
const partVocabulary = (await trackedJson('packages/styles/src/parts.json')).components;
const manifests = new Map();
for (const framework of frameworks) manifests.set(framework.id, await trackedJson(`packages/${framework.id}/package.json`));
const prettyPeers = manifest => Object.entries(manifest.peerDependencies ?? {}).map(([name, version]) => `\`${name}@${version}\``).join('<br>') || '선언된 런타임 피어 없음';
const specSectionsVitePressPagesRepublished = new Set([
  'asset-integration-and-composition-completion', 'calendar-integration', 'dismissal-and-focus-policy',
  'editing-commits-and-notifications', 'focus-and-activation-policy', 'form-states-and-acceptance',
  'form-structure-and-acceptance', 'forms-reset-and-composition', 'keyboard-and-accessibility',
  'keyboard-focus-and-state-transitions', 'keyboard-form-and-structure', 'native-structure-and-mandatory-ordering',
  'official-requirements', 'plain-semantic-api', 'project-api-and-defaults', 'responsive-mobile-requirements',
  'stable-parts-and-states', 'structure-and-acceptance', 'translation-and-accessible-feedback', 'view-and-date-interaction',
]);
const anchorPattern = /^[A-Za-z0-9_][A-Za-z0-9_\-.]*$/;
const specSections = (spec, path) => spec.split(/^## /m).slice(1).map(section => {
  const line = section.split('\n')[0].trimEnd();
  const match = line.match(/^(.+?)\s*\{#([^}]+)\}$/);
  if (!match || !anchorPattern.test(match[2])) throw new Error(`Spec heading needs an explicit {#anchor}: ${path}: ## ${line}`);
  return { heading: match[1], anchor: match[2], body: section.slice(section.indexOf('\n') + 1).trim() };
});
const docPages = [];
for (const group of ['getting-started', 'legal']) {
  const directory = resolve(root, 'docs', group);
  staleOutputs.push(resolve(site, group));
  for (const name of (await readdir(directory)).sort()) if (name.endsWith('.md')) {
    const path = `docs/${group}/${name}`;
    const content = (await trackedRead(path)).replaceAll(/\[([^\]]+)\]\(https:\/\/github\.com\/moreal\/krds\/blob\/main\/([^)]+)\)/g, (all, label, sourcePath) => link(sourcePath, label));
    emit(resolve(site, group, name), content);
    docPages.push(path);
  }
}
const patternIds = (await trackedJson('catalog/pattern-examples.json')).patterns.map(pattern => pattern.id);
for (const name of ['README.md', ...patternIds.map(id => `${id}.md`), 'native-handoff.md', 'sources.md']) {
  const path = `docs/patterns/${name}`;
  if (!existsSync(resolve(root, path))) continue;
  const markdown = await trackedRead(path);
  const destinationOf = target => relative(root, resolve(root, dirname(path), target));
  const patternPage = destination => /^docs\/patterns\/[^/]+\.md$/.test(destination) ? `/patterns/${destination.endsWith('/README.md') ? '' : destination.split('/').at(-1).replace(/\.md$/, '')}` : /^docs\/components\/[^/]+\.md$/.test(destination) ? destination.replace(/^docs|\.md$/g, '') : undefined;
  if (name === 'native-handoff.md') {
    for (const destination of localLinkTargets(markdown).map(destinationOf)) if (!patternPage(destination)) publish(destination);
    staleOutputs.push(resolve(site, 'patterns', name));
    continue;
  }
  const content = safeProse(markdown.replaceAll(markdownLink, (all, label, target) => {
    if (isWebOrAnchor(target)) return all;
    const destination = destinationOf(target);
    const page = patternPage(destination);
    return page === undefined ? link(destination, label) : `[${label}](${page})`;
  }));
  emit(resolve(site, 'patterns', name === 'README.md' ? 'index.md' : name), name === 'sources.md' ? content + '\n\n> 보존된 공식 원본 HTML은 이 사이트로 배포하지 않습니다. 위 공식 링크가 1차 출처입니다.\n' : content);
}
let index = '# 컴포넌트 목록 {#component-catalog}\n\n| 컴포넌트 | 한국어 이름 | 가져오는 이름 |\n| --- | --- | --- |\n';
const exampleRegistryPath = 'apps/docs/example-evidence.json';
const exampleRegistry = existsSync(resolve(root, exampleRegistryPath)) ? await trackedJson(exampleRegistryPath) : { examples: [] };
const exampleEvidence = [];
const exampleSources = new Map();
for (const example of exampleRegistry.examples) {
  const source = await trackedRead(example.sourcePath);
  if (hash(source) !== example.sourceSha256) throw new Error(`Compiler example source changed: ${example.sourcePath}`);
  for (const path of example.evidencePaths) if (!existsSync(resolve(root, path))) throw new Error(`Missing compiler evidence: ${path}`);
  if (example.status !== 'compiler-checked' || !example.command || !example.componentIds.length || !example.publicPackageConsumption) throw new Error(`Incomplete compiler evidence for ${example.sourcePath}`);
  for (const proof of example.proofInputs ?? []) {
    const bytes = await trackedRead(proof.path);
    if (hash(bytes) !== proof.sha256 || Buffer.byteLength(bytes) !== proof.bytes) throw new Error(`Compiler checkpoint evidence changed: ${proof.path}`);
  }
  if (example.consumedArtifact) {
    const bytes = await readFile(resolve(root, example.consumedArtifact.path));
    if (hash(bytes) !== example.consumedArtifact.sha256) throw new Error(`Compiler-consumed artifact changed: ${example.consumedArtifact.path}`);
  }
  exampleEvidence.push(example);
  exampleSources.set(example, source);
}
for (const framework of coverage.stableFrameworks) {
  const mapped = new Set(exampleEvidence.filter(example => example.framework === framework).flatMap(example => example.componentIds));
  if (mapped.size !== web.length || web.some(component => !mapped.has(component.id))) throw new Error(`Incomplete ${framework} public compiler checkpoint mapping`);
}
for (const directory of ['compatibility', 'components', 'examples', 'public/sources']) staleOutputs.push(resolve(site, directory));
for (const component of web) {
  const officialSource = await trackedRead(component.source.localPath);
  if (hash(officialSource) !== component.source.sha256) throw new Error(`Frozen KRDS source changed: ${component.source.localPath}`);
  const spec = await trackedRead(component.specPath);
  const republished = specSections(spec, component.specPath).filter(section => specSectionsVitePressPagesRepublished.has(section.anchor));
  const contract = semanticContract(component.exportName);
  index += `| [${component.nameEn}](./${component.id}) | ${component.nameKo} | \`${component.exportName}\` |\n`;
  const titleAnchor = slugify(component.nameEn);
  if (!anchorPattern.test(titleAnchor)) throw new Error(`Component title anchor is not a valid explicit anchor: ${component.id}: ${titleAnchor}`);
  const properties = semanticProperties(component.exportName);
  const guide = await trackedJson(`catalog/component-guides/${component.id}.json`);
  const at = `catalog/component-guides/${component.id}.json`;
  const prose = (value, where) => { if (typeof value !== 'string' || !value.trim() || /[|\n]/.test(value)) throw new Error(`${at}: ${where} must be one line of prose without "|"`); return safeProse(value.trim()); };
  for (const key of ['usage', 'props', 'keyboard', 'accessibility', 'notes']) if (!Array.isArray(guide[key])) throw new Error(`${at}: ${key} must be a list`);
  if (!guide.usage.length) throw new Error(`${at}: usage is required`);
  if (properties.length && guide.props.map(prop => prop.name).join() !== properties.map(([name]) => name).join()) throw new Error(`${at}: props must list exactly ${properties.map(([name]) => name).join(', ')}`);
  const list = (items, where) => items.map((item, index) => `- ${prose(item, `${where}[${index}]`)}\n`).join('');
  let page = `---\ntitle: '${component.nameEn.replaceAll("'", "''")}'\n---\n\n# ${component.nameEn} {#${titleAnchor}}\n\n**${component.nameKo}** — ${summaries[component.id]}\n\n## 사용법 {#usage}\n\n${list(guide.usage, 'usage')}`;
  if (guide.avoid !== undefined) { if (!Array.isArray(guide.avoid) || !guide.avoid.length) throw new Error(`${at}: avoid must be a non-empty list when present`); page += `\n### 쓰지 않는 경우 {#when-not-to-use}\n\n${list(guide.avoid, 'avoid')}`; }
  if (guide.notes.length) page += `\n## 알아 둘 점 {#notes}\n\n${list(guide.notes, 'notes')}`;
  if (guide.accessibility.length) page += `\n## 접근성 {#accessibility}\n\n${list(guide.accessibility, 'accessibility')}`;
  if (guide.keyboard.length) page += '\n## 키보드 조작 {#keyboard}\n\n| 키 | 동작 |\n| --- | --- |\n' + guide.keyboard.map((row, index) => `| ${prose(row.keys, `keyboard[${index}].keys`)} | ${prose(row.action, `keyboard[${index}].action`)} |\n`).join('');
  if (guide.props.length) {
    page += '\n## 속성 {#props}\n';
    for (const [index, example] of (guide.examples ?? []).entries()) {
      const where = `examples[${index}]`;
      if (!/^[a-z][a-z0-9-]*$/.test(example.id)) throw new Error(`${at}: ${where}.id must be lowercase words joined by "-"`);
      const unknown = [...example.props.map(prop => prop.name), ...Object.keys(example.values).filter(name => name !== 'children'), ...(example.comparisons ?? []).flatMap(comparison => [...comparison.without ?? [], ...Object.keys(comparison.with ?? {})])].filter(name => !guide.props.some(prop => prop.name === name));
      if (unknown.length) throw new Error(`${at}: ${where} uses unknown props ${unknown.join(', ')}`);
      page += `\n### ${prose(example.title, `${where}.title`)} {#props-${example.id}}\n\n${prose(example.description, `${where}.description`)}\n`;
    }
    if (guide.examples?.length) page += '\n### 모든 속성 {#all-props}\n';
    page += '\n| 이름 | 타입 | 기본값 | 설명 |\n| --- | --- | --- | --- |\n';
    for (const prop of guide.props) {
      const declared = properties.find(([name]) => name === prop.name)?.[1];
      const type = declared?.type ?? prop.type;
      if (typeof type !== 'string' || !type.trim()) throw new Error(`${at}: ${prop.name} needs a type`);
      const required = declared ? declared.required : prop.required === true;
      page += `| \`${prop.name}\`${required ? ' **필수**' : ''} | \`${type.replaceAll('|', '\\|')}\` | ${prop.default == null ? '—' : prose(prop.default, `${prop.name}.default`)} | ${prose(prop.description, `${prop.name}.description`)} |\n`;
    }
    page += '\n콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/#native-content-and-event-transport).\n';
    if (contract) page += code(contract);
  }
  const vocabulary = partVocabulary[component.id];
  if (vocabulary?.parts.length) page += `\n## 스타일링 {#styling}\n\n\`@unofficial-krds/styles/${component.id}.css\`의 [선택자](../getting-started/styling#select-parts-and-states)에 쓰는 값입니다.\n\n| \`data-krds-part\` | \`data-krds-state\` |\n| --- | --- |\n${vocabulary.parts.map(part => `| \`${part}\` | ${(vocabulary.states[part] ?? []).map(state => `\`${state}\``).join(', ') || '—'} |\n`).join('')}`;
  page += `\n## 참고 {#references}\n\n- [KRDS 공식 안내](${component.canonicalUrl})\n`;
  publish(component.specPath);
  for (const section of republished) for (const target of localLinkTargets(section.body)) publish(relative(root, resolve(root, 'specs/components', target)));
  for (const path of ['packages/contracts/src/types.ts', 'catalog/components.json']) publish(path);
  emit(resolve(site, 'components', `${component.id}.md`), page);
  emit(resolve(root, 'docs/components', `${component.id}.md`), page.replaceAll('../compatibility/', '../compatibility/README.md').replaceAll('../getting-started/styling#', '../getting-started/styling.md#'));
}
index += '\nKRDS 웹 컴포넌트 54개입니다. 검색으로 영문 이름, 한국어 이름, 키보드 안내를 찾을 수 있습니다. 스플래시 화면(Splash screen)은 플랫폼 전용이라 제외합니다.\n\n컴포넌트 페이지마다 React, SolidJS, Svelte, Vue, Angular, Lit, Qwik 예제를 직접 실행하고 코드를 볼 수 있습니다. 접근성 처리는 컴포넌트에 들어 있으므로, 접근성 절에는 직접 챙겨야 할 일만 적습니다.\n';
emit(resolve(site, 'components/index.md'), index);
emit(resolve(root, 'docs/components/README.md'), index);
let matrix = '# 프레임워크 호환성 {#framework-compatibility}\n\n프레임워크마다 패키지가 따로 있습니다. 앱에는 피어 의존성 범위 안의 프레임워크가 있어야 합니다. 패키지는 아직 npm에 게시하지 않았으므로 [설치하기](../getting-started/installation)를 따라 설치합니다.\n\n| 프레임워크 | 패키지 | 피어 의존성 | 테스트한 버전 |\n| --- | --- | --- | --- |\n';
for (const framework of frameworks) {
  const manifest = manifests.get(framework.id);
  const tested = Object.keys(manifest.peerDependencies ?? {}).filter(name => name in framework.pins).map(name => `\`${name}@${framework.pins[name]}\``).join('<br>');
  matrix += `| ${frameworkLabel[framework.id]} | \`${manifest.name}@${manifest.version}\` | ${prettyPeers(manifest)} | ${tested || '—'} |\n`;
}
matrix += `\n${await trackedRead('docs/compatibility/framework-usage.md')}`;
emit(resolve(site, 'compatibility/index.md'), matrix);
emit(resolve(root, 'docs/compatibility/README.md'), matrix);
for (const framework of frameworks) {
  const compatibilityPath = `docs/compatibility/${framework.id}.md`;
  const registered = exampleEvidence.filter(example => example.framework === framework.id);
  publish(`packages/${framework.id}/package.json`); if (existsSync(resolve(root, compatibilityPath))) publish(compatibilityPath);
  for (const example of registered) publish(example.sourcePath);
  for (const name of ['CatalogExample.tsx','catalog-examples.tsx','examples.tsx','DocsConsumer.svelte','CatalogExamples.vue','ConsumerExample.vue','full-catalog.ts','fixture-app.ts','main.tsx']) { const path = `apps/fixture-${framework.id}/src/${name}`; if (existsSync(resolve(root, path))) publish(path); }
}
const artifactCheckpointPath = 'apps/docs/artifact-checkpoint.json';
const artifactCheckpoint = await trackedJson(artifactCheckpointPath);
if (artifactCheckpoint.schemaVersion !== 1 || artifactCheckpoint.kind !== 'historical-artifact-checkpoint' || artifactCheckpoint.currentCandidate !== false || artifactCheckpoint.publicationAuthorized !== false || !Array.isArray(artifactCheckpoint.inventories)) throw new Error('Invalid historical artifact checkpoint scope');
const artifactEvidence = artifactCheckpoint.inventories;
for (const path of frozenDeclarations.keys()) publish(path);
const distributedSources = [];
for (const path of sourceLinks) {
  const source = frozenDeclarations.get(path) ?? await trackedRead(path);
  emit(resolve(site, 'public/sources', `${path}.txt`), source);
  distributedSources.push({ sourcePath: path, outputPath: `sources/${path}.txt`, bytes: Buffer.byteLength(source), sha256: hash(source) });
}
emit(resolve(site, 'public/docs-metadata.json'), JSON.stringify({ schemaVersion: 1, runKind: 'local-documentation-checkpoint', globalCandidate: false, baseline: catalog.krdsBaselineId, webEntryCount: web.length, stableFrameworks: coverage.stableFrameworks, examples: exampleEvidence, artifactEvidence, distributedSources, referenceOnlySources: [...referenceOnlySources].map(([sourcePath, url]) => ({ sourcePath, url })), sourceInputs: [...sourceInputs.values()] }, null, 2) + '\n');
for (const path of staleOutputs) await rm(path, { recursive: true, force: true });
for (const [path, text] of outputs) { await mkdir(dirname(path), { recursive: true }); await writeFile(path, text); }
console.log(`Generated ${web.length} component pages, ${frameworks.length} native profiles, ${exampleEvidence.length} registered compiler examples.`);
