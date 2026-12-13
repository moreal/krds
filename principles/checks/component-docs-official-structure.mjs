#!/usr/bin/env node
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const officialOrder = ['usage', 'notes', 'accessibility', 'keyboard', 'props', 'styling', 'references'];
const required = ['usage', 'accessibility', 'props', 'references'];
const directory = resolve(root, 'docs/components');
const officialPageSaysWhenNotToUse = new Map(JSON.parse(readFileSync(resolve(root, 'catalog/components.json'), 'utf8')).components
  .map(component => [`${component.id}.md`, readFileSync(resolve(root, component.source.localPath), 'utf8').includes('사용하기 적합하지 않은 경우')]));

const violations = readdirSync(directory).filter(name => name.endsWith('.md') && name !== 'README.md').sort().flatMap(name => {
  const file = `docs/components/${name}`;
  const sections = readFileSync(resolve(directory, name), 'utf8').split('\n')
    .map((line, index) => ({ line: index + 1, heading: line.match(/^## (.*?)(?:\s*\{#([^\s{}]+)\})?\s*$/) }))
    .filter(({ heading }) => heading).map(({ line, heading }) => ({ line, title: heading[1], anchor: heading[2] }));
  const known = sections.filter(section => officialOrder.includes(section.anchor));
  const found = [];
  if (officialPageSaysWhenNotToUse.get(name) && !readFileSync(resolve(directory, name), 'utf8').includes('{#when-not-to-use}')) found.push(`${file}: the official page says when not to use the component; add "avoid" to its guide`);
  for (const section of sections) if (!officialOrder.includes(section.anchor)) found.push(`${file}:${section.line}: section "${section.title}" has ${section.anchor ? `anchor "${section.anchor}", which` : 'no anchor, so it'} is not part of the official structure`);
  for (const anchor of required) if (!known.some(section => section.anchor === anchor)) found.push(`${file}: missing required section "${anchor}"`);
  const outOfOrder = known.find((section, index) => index > 0 && officialOrder.indexOf(section.anchor) < officialOrder.indexOf(known[index - 1].anchor));
  if (outOfOrder) found.push(`${file}:${outOfOrder.line}: "${outOfOrder.anchor}" comes after "${known[known.indexOf(outOfOrder) - 1].anchor}"; the order is ${officialOrder.join(', ')}`);
  return found;
});

for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s).` : 'component-docs-official-structure: no violations');
process.exit(violations.length ? 1 : 0);
