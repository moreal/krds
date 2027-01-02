#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const read = file => readFileSync(resolve(root, file), 'utf8');
const listed = (...patterns) => execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', ...patterns], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);

const krdsProperty = /(?<![\w-])--krds-[A-Za-z0-9_-]+/g;
const adapters = { angular: 'src/lib', lit: 'src', qwik: 'src', react: 'src', solid: 'src', svelte: 'src/lib', vue: 'src' };
const sharedFiles = { calendar: ['datemodel', 'dateutils', 'translations'], 'coach-mark': ['coachpopover'], 'date-input': ['datemodel', 'dateutils', 'translations'] };
const sharedTexts = { footer: 'packages/contracts/src/operator-text.ts', identifier: 'packages/contracts/src/operator-text.ts' };
const plain = name => name.replaceAll('-', '').toLowerCase();

function tokenViolations() {
  const official = new Set(globSync('upstream/krds/raw/kit/**/*.css', { cwd: root }).flatMap(file => read(file).match(krdsProperty) ?? []));
  return listed('packages/*/src/*', 'packages/*/examples/*', 'apps/*/src/*').filter(file => /\.(css|ts|tsx|js|mjs|vue|svelte|astro|html)$/.test(file) && !/\.test\.[a-z]+$/.test(file)).flatMap(file =>
    read(file).split('\n').flatMap((line, index) => [...new Set(line.match(krdsProperty) ?? [])].filter(name => !official.has(name)).map(name => `${file}:${index + 1}: ${name} is not an official KRDS token; use the official one or name it --unofficial-krds-*`)));
}

function componentSource(adapter, component) {
  const names = [plain(component), ...sharedFiles[component] ?? []];
  const shared = sharedTexts[component] ? [sharedTexts[component]] : [];
  return [...shared, ...listed(`packages/${adapter}/${adapters[adapter]}/*`).filter(file => {
    const parts = file.split(/\/(?:components|internal)\//)[1]?.split('/');
    return parts && (names.includes(plain(parts[0])) || names.includes(plain(basename(file).split('.')[0])));
  })].map(read).join('\n');
}

function textViolations() {
  const file = 'principles/krds-default-texts.json';
  const { official, ours } = JSON.parse(read(file));
  const sourceIds = new Set(JSON.parse(read('principles/sources.json')).sources.map(source => source.id));
  const violations = [];
  for (const { component, source, texts } of official) {
    const page = source.startsWith('upstream/') ? read(source).replaceAll(/<[^>]*>/g, '').replaceAll(/\s+/g, ' ') : undefined;
    if (!page && !sourceIds.has(source)) violations.push(`${file}: ${component} cites unknown source "${source}"`);
    for (const text of texts) if (page && !page.includes(text)) violations.push(`${file}: "${text}" is not on the page ${source}`);
  }
  for (const { component, texts } of [...official, ...ours]) for (const adapter of Object.keys(adapters)) {
    const source = componentSource(adapter, component);
    for (const text of texts) if (!source.includes(text)) violations.push(`packages/${adapter}: ${component} does not have the default text "${text}"`);
  }
  return violations;
}

const violations = [...tokenViolations(), ...textViolations()];
for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s).` : 'krds-definition-first: no violations');
process.exit(violations.length ? 1 : 0);
