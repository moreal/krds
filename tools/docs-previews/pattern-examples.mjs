import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const PREFIX = 'pattern-';
const EXTENSIONS = { react: 'tsx', solid: 'tsx', qwik: 'tsx', svelte: 'svelte', vue: 'vue', angular: 'ts', lit: 'ts' };
export const isPatternExample = exampleId => exampleId.startsWith(PREFIX);
export const patternExampleId = pattern => `${PREFIX}${pattern.id}`;
export const loadPatternExamples = root => JSON.parse(readFileSync(resolve(root, 'catalog/pattern-examples.json'), 'utf8')).patterns;
export function patternSource(framework, pattern) {
  const extension = EXTENSIONS[framework];
  return { file: `patterns/${pattern.id}.${extension}`, extension, language: extension, symbol: framework === 'lit' ? 'example' : pattern.exportName };
}
export const docsPageOf = ({ componentId, exampleId }) => isPatternExample(exampleId) ? `patterns/${exampleId.slice(PREFIX.length)}.html` : `components/${componentId}.html`;
