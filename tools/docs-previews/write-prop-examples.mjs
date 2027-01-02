#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { frameworks } from './contract.mjs';
import { isPropExample, loadPropExamples, propExampleId, propSnippet } from './prop-examples.mjs';
import { isPatternExample, loadPatternExamples, patternExampleId, patternSource } from './pattern-examples.mjs';

const root = resolve(import.meta.dirname, '../..');
const examples = loadPropExamples(root), patterns = loadPatternExamples(root);
const outputs = new Map();
const generatedDirectories = [];

for (const framework of frameworks) {
  const previews = `apps/fixture-${framework}/src/docs-preview`, directory = `${previews}/prop-examples`;
  generatedDirectories.push(directory);
  const definitionsPath = `${previews}/definitions.json`;
  const written = JSON.parse(readFileSync(resolve(root, definitionsPath), 'utf8'));
  const demos = written.demos.filter(demo => !isPropExample(demo.exampleId) && !isPatternExample(demo.exampleId));
  const imports = [], entries = [];
  const modules = [
    ...examples.map(example => {
      const { code, extension, language, symbol } = propSnippet(framework, example), file = `${example.componentId}/${example.id}.${extension}`;
      outputs.set(`${directory}/${file}`, code);
      return { componentId: example.componentId, exampleId: propExampleId(example), path: `${directory}/${file}`, specifier: `./${file}`, language, symbol };
    }),
    ...patterns.map(pattern => {
      const { file, language, symbol } = patternSource(framework, pattern);
      return { componentId: pattern.componentId, exampleId: patternExampleId(pattern), path: `${previews}/${file}`, specifier: `../${file}`, language, symbol };
    }),
  ];
  modules.forEach(({ componentId, exampleId, path, specifier, language, symbol }, index) => {
    const name = `Example${index}`;
    imports.push(['svelte', 'vue'].includes(framework) ? `import ${name} from '${specifier}';` : `import { ${symbol} as ${name} } from '${specifier.replace(/\.tsx?$/, '')}';`);
    entries.push(`  '${componentId}/${exampleId}': ${name},`);
    const defaultAt = demos.findIndex(demo => demo.componentId === componentId && demo.exampleId === 'default');
    const before = demos[defaultAt], { ranges: _ranges, ...sourceStyle } = before.sources.find(source => source.role === 'style');
    const siblings = demos.filter(demo => demo.componentId === componentId).length;
    demos.splice(defaultAt + siblings, 0, {
      ...before, exampleId,
      sources: [
        { path, role: 'example', language, symbolOrBranch: symbol },
        { path: `${directory}/index.ts`, role: 'host', language: 'ts', symbolOrBranch: 'propExamples' },
        ...before.sources.filter(source => source.role === 'host' && !source.ranges && !source.path.endsWith('/examples.ts') && !source.path.endsWith('/Example.ts')),
        sourceStyle,
      ],
    });
  });
  outputs.set(`${directory}/index.ts`, `${imports.join('\n')}\n\nexport const propExamples = {\n${entries.join('\n')}\n};\n`);
  outputs.set(definitionsPath, `${JSON.stringify({ ...written, demos }, null, 2)}\n`);
}

const existing = generatedDirectories.filter(directory => existsSync(resolve(root, directory)))
  .flatMap(directory => readdirSync(resolve(root, directory), { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).map(entry => resolve(entry.parentPath, entry.name)));
const wanted = new Set([...outputs.keys()].map(path => resolve(root, path)));
const leftover = existing.filter(path => !wanted.has(path));
const stale = [...outputs].filter(([path, text]) => !existsSync(resolve(root, path)) || readFileSync(resolve(root, path), 'utf8') !== text).map(([path]) => path);

if (process.argv.includes('--check')) {
  if (stale.length || leftover.length) { console.error(`Prop examples differ from catalog/component-guides. Run node tools/docs-previews/write-prop-examples.mjs\n${[...stale, ...leftover].join('\n')}`); process.exit(1); }
  console.log(`${examples.length} prop examples match in ${frameworks.length} frameworks.`);
} else {
  for (const path of leftover) rmSync(path);
  for (const path of stale) { mkdirSync(dirname(resolve(root, path)), { recursive: true }); writeFileSync(resolve(root, path), outputs.get(path)); }
  console.log(`Wrote ${stale.length} files for ${examples.length} prop examples.`);
}
