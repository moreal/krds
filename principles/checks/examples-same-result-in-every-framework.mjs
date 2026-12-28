#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const REFERENCE = 'react';
const SHARED_STYLESHEET = 'tools/docs-previews/preview.css';
const sharedFields = ['status', 'acceptanceId', 'minHeight', 'layout'];

const read = path => readFileSync(resolve(root, path), 'utf8');
const lineAt = (text, index) => text.slice(0, index).split('\n').length;
const lineOf = (text, needle) => Math.max(1, text.split('\n').findIndex(line => line.includes(needle)) + 1);

const previews = readdirSync(resolve(root, 'apps')).filter(name => name.startsWith('fixture-') && existsSync(resolve(root, 'apps', name, 'src/docs-preview/definitions.json'))).sort()
  .map(name => {
    const directory = `apps/${name}/src/docs-preview`, file = `${directory}/definitions.json`, text = read(file);
    return { framework: name.slice('fixture-'.length), directory, file, text, demos: new Map(JSON.parse(text).demos.map(demo => [`${demo.componentId}/${demo.exampleId}`, demo])) };
  });
const reference = previews.find(preview => preview.framework === REFERENCE);
const violations = [];

for (const { framework, directory, file, text, demos } of previews) {
  for (const [id, demo] of demos) {
    const wanted = reference.demos.get(id);
    const line = lineOf(text, `"${demo.componentId}"`);
    if (!wanted) { violations.push(`${file}:${line}: example "${id}" does not exist in ${REFERENCE}`); continue; }
    for (const field of sharedFields) if (demo[field] !== wanted[field]) violations.push(`${file}:${line}: example "${id}" has ${field} ${JSON.stringify(demo[field])}, but ${JSON.stringify(wanted[field])} in ${REFERENCE}`);
  }
  for (const id of reference.demos.keys()) if (!demos.has(id)) violations.push(`${file}:1: example "${id}" is missing in ${framework}`);

  const sources = readdirSync(resolve(root, directory), { recursive: true }).map(name => `${directory}/${name}`).filter(path => /\.(css|html|tsx?|vue|svelte)$/.test(path));
  if (!sources.some(path => read(path).includes(SHARED_STYLESHEET))) violations.push(`${directory}:1: does not load ${SHARED_STYLESHEET}`);
  for (const path of sources) {
    const source = read(path);
    const own = path.endsWith('.css')
      ? source.replace(/\/\*[\s\S]*?\*\//g, comment => comment.replace(/\S/g, ' ')).replace(/@import[^;]*;/g, rule => rule.replace(/\S/g, ' ')).search(/\S/)
      : source.search(/<style\b|\bstyles:/);
    if (own !== -1) violations.push(`${path}:${lineAt(source, own)}: styles only this framework's examples; put the rule in ${SHARED_STYLESHEET}`);
  }
}

for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s).` : 'examples-same-result-in-every-framework: no violations');
process.exit(violations.length ? 1 : 0);
