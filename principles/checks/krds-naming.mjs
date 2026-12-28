#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const spelledOut = { bg: 'background', btn: 'button', img: 'image', txt: 'text', nav: 'navigation', desc: 'description', msg: 'message', num: 'number', col: 'column', pos: 'position', xs: 'xsmall', sm: 'small', md: 'medium', lg: 'large', xl: 'xlarge', xxs: 'xxsmall', xxl: 'xxlarge' };
const lowerCaseHyphenated = /^[a-z0-9]+(-{1,2}[a-z0-9]+)*$/;

function brokenRules(name) {
  if (!lowerCaseHyphenated.test(name)) return ['is not lower-case words joined by hyphens'];
  return name.split('-').filter(word => word in spelledOut).map(word => `abbreviates "${spelledOut[word]}" as "${word}"`);
}

function customPropertyViolations() {
  const stylesheets = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard', 'packages/styles/src/*.css', 'apps/docs/src/*.css'], { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
  const declared = new Map();
  for (const file of stylesheets) readFileSync(resolve(root, file), 'utf8').split('\n').forEach((line, index) => {
    for (const [, name] of line.matchAll(/(?<![\w-])--([A-Za-z0-9_-]+)\s*:/g)) if (!declared.has(name)) declared.set(name, `${file}:${index + 1}`);
  });
  return [...declared].filter(([name]) => !name.startsWith('krds-')).flatMap(([name, where]) => brokenRules(name).map(rule => `${where}: --${name} ${rule}`));
}

function partNameViolations() {
  const file = 'packages/styles/src/parts.json';
  const names = new Set();
  const collect = value => {
    if (typeof value === 'string') names.add(value);
    else if (Array.isArray(value)) value.forEach(collect);
    else if (value && typeof value === 'object') for (const [key, child] of Object.entries(value)) { names.add(key); collect(child); }
  };
  collect(JSON.parse(readFileSync(resolve(root, file), 'utf8')).components);
  return [...names].sort().flatMap(name => brokenRules(name).map(rule => `${file}: "${name}" ${rule}`));
}

const violations = [...customPropertyViolations(), ...partNameViolations()];
for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s).` : 'krds-naming: no violations');
process.exit(violations.length ? 1 : 0);
