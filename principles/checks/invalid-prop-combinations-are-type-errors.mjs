#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const contracts = resolve(root, 'packages/contracts');
const guides = 'catalog/component-guides';
const announcesRejection = /오류가 (?:납니다|발생합니다)|(?:Type|Range)?Error`|함께 (?:쓸|줄|넘길|지정할) 수 없|함께 (?:쓰지|주지|넘기지) 않|함께 넘겨야|둘 중 하나만|빠뜨리면/;
const decidedAtRunTime = new Map([
  ['accordion', ['펼쳐 둘 `id`를 둘 이상 넘기면']],
  ['button', ['이름이 없으면 오류가 납니다']],
  ['calendar', ['형식이 틀리거나 `min`·`max`를 벗어난 값']],
  ['contextual-help', ['한 과업 흐름에서 도움 패널과 함께 쓰지도']],
  ['fab', ['4개 이상 넘기면']],
  ['pagination', ['무한 스크롤과 함께 쓰지']],
  ['spinner', ['범위를 벗어나면']],
  ['step-indicator', ['3개에서 7개까지']],
  ['tab-bar', ['5개를 넘으면']],
  ['table', ['`columns`에 없는 `id`이면']],
  ['tooltip', ['HTML `title` 속성 대신']],
]);

function contractViolations() {
  const compiler = createRequire(resolve(contracts, 'package.json')).resolve('typescript/bin/tsc');
  const { status, stdout, stderr } = spawnSync(process.execPath, [compiler, '-p', 'tsconfig.test.json', '--noEmit', '--pretty', 'false'], { cwd: contracts, encoding: 'utf8' });
  if (status === 0) return [];
  const errors = [...stdout.matchAll(/^(\S+?)\((\d+),\d+\): error (.*)$/gm)].map(([, file, line, message]) => `packages/contracts/${file}:${line}: ${message}`);
  return errors.length ? errors : [`packages/contracts/tsconfig.test.json: the compiler failed: ${(stderr || stdout).trim()}`];
}

function guideViolations() {
  return readdirSync(resolve(root, guides)).filter(name => name.endsWith('.json')).sort().flatMap(name => {
    const allowed = decidedAtRunTime.get(name.replace('.json', '')) ?? [];
    return readFileSync(resolve(root, guides, name), 'utf8').split('\n').flatMap((line, index) =>
      announcesRejection.test(line) && !allowed.some(sentence => line.includes(sentence))
        ? [`${guides}/${name}:${index + 1}: describes a rejected combination in prose; make the type reject it, or list it as decided at run time: ${line.trim()}`]
        : []);
  });
}

const violations = [...contractViolations(), ...guideViolations()];
for (const violation of violations) console.log(violation);
console.log(violations.length ? `\n${violations.length} violation(s).` : 'invalid-prop-combinations-are-type-errors: no violations');
process.exit(violations.length ? 1 : 0);
