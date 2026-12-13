#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildPages } from '../../apps/docs/scripts/content.mjs';
import { highlightLanguages } from '../../apps/docs/scripts/highlight.mjs';

const root = resolve(import.meta.dirname, '../..');
const firstLine = code => JSON.stringify(code.split('\n', 1)[0].slice(0, 60));

const codeBlocks = blocks => blocks.flatMap(block =>
  block.type === 'code' && 'language' in block ? [block]
    : block.type === 'list' ? block.items.flatMap(item => codeBlocks(item.blocks))
    : block.type === 'quote' ? codeBlocks(block.blocks) : []);

async function docsPageBlocksWithoutTokens() {
  return (await buildPages(resolve(root, 'apps/docs'))).flatMap(page => codeBlocks(page.blocks).filter(block => !block.lines).map(block => {
    const reason = block.language ? `language "${block.language}" is not loaded in apps/docs/scripts/highlight.mjs` : 'no language on the fence';
    return `apps/docs/${page.sourcePath}: ${reason}: ${firstLine(block.value)}`;
  }));
}

function codeBlockComponentsRenderedWithoutTokens() {
  const components = resolve(root, 'apps/docs/src/components');
  return readdirSync(components).filter(name => name.endsWith('.tsx')).flatMap(name =>
    readFileSync(resolve(components, name), 'utf8').split('\n').flatMap((line, index) =>
      (line.match(/<CodeBlock\b[^>]*>/g) ?? []).filter(use => !/\blines=/.test(use))
        .map(() => `apps/docs/src/components/${name}:${index + 1}: <CodeBlock> rendered without lines, so this code shows plain`)));
}

const notReaderFacing = /^(docs\/(execution|reviews)\/|LICENSES\/|upstream\/|artifacts\/|tools\/release-evidence\/|apps\/docs\/compiler-checkpoints\/|(PLAN|LICENSE|THIRD-PARTY-NOTICES)\.md$)/;

function readerFacingFencesWithoutLanguage() {
  const markdown = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '*.md'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  return markdown.filter(file => !notReaderFacing.test(file)).flatMap(file => {
    const found = []; let open = null;
    readFileSync(resolve(root, file), 'utf8').split('\n').forEach((line, index) => {
      const fence = line.match(/^\s*(`{3,}|~{3,})\s*(\S*)/);
      if (!fence) return;
      if (open) { if (fence[1][0] === open[0] && fence[1].length >= open.length && !fence[2]) open = null; return; }
      open = fence[1];
      if (!fence[2]) found.push(`${file}:${index + 1}: fence has no language (use "text" for output that is not code)`);
    });
    return found;
  });
}

const violations = [...await docsPageBlocksWithoutTokens(), ...codeBlockComponentsRenderedWithoutTokens(), ...readerFacingFencesWithoutLanguage()];
for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s). Loaded languages: ${[...highlightLanguages].sort().join(', ')}` : 'example-code-highlighting: no violations');
process.exit(violations.length ? 1 : 0);
