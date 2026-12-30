import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {analyzeApp, executedParts, findExecutedChange} from '../testing/executed-code.mjs';
import {findMissed, loadHistory, saveHistory, selectScenarios, summarize, toHistory} from '../testing/executed-code-history.mjs';

const app = `
const label = "Tag";
const shared = value => value.trim();
function Tag(props) { return props.removable ? shared(label) : "plain"; }
function Badge() { return "badge"; }
const components = { tag: Tag, badge: Badge };
document.body.append(components[location.hash.slice(1)]({}));
`;
const without = (source, ...skipped) => [[[0, source.length, 1], ...skipped.map(text => { const start = source.indexOf(text); assert.ok(start >= 0, text); return [start, start + text.length, 0]; })]];
const change = (before, after, skipped = []) => findExecutedChange(analyzeApp(before), analyzeApp(after), executedParts(without(before, ...skipped)));
const tagBody = '{ return props.removable ? shared(label) : "plain"; }';
const badgeBody = '{ return "badge"; }';

test('a scenario is selected only when code that it ran changed', () => {
  assert.equal(change(app, app), null);
  const editedBadge = app.replace('"badge"; }', '"new badge"; }');
  assert.ok(change(app, editedBadge));
  assert.equal(change(app, editedBadge, [badgeBody]), null);
  const editedShared = app.replace('value.trim()', 'value.trimEnd()');
  assert.ok(change(app, editedShared, [badgeBody]));
  assert.equal(change(app, editedShared, [tagBody, 'value.trim()']), null);
});

test('a branch that did not run can change, also inside a function that did run', () => {
  const edited = app.replace('shared(label)', 'shared(label + "!")');
  assert.ok(change(app, edited));
  assert.equal(change(app, edited, ['shared(label)']), null);
});

test('renamed top-level names are the same code, while swapped names are not', () => {
  assert.equal(change(app, app.replaceAll('shared', 'shared$1').replaceAll('label', 'label2')), null);
  assert.ok(change(app, app.replace('tag: Tag, badge: Badge', 'tag: Badge, badge: Tag')));
  const shorthand = 'const size = 1; const theme = { size }; use(theme);';
  assert.ok(change(shorthand, shorthand.replace('size = 1', 'size = 2')));
});

test('every top-level value that executed code can reach counts as executed', () => {
  assert.ok(change(app, app.replace('"Tag"', '"Label"')));
  assert.equal(change(app, `${app}const unused = 1;`), null);
  assert.ok(change('var a = 1; var a = 2; use(a);', 'var a = 1; var a = 3; use(a);'));
});

test('a new or changed start-up statement selects every scenario', () => {
  assert.ok(change(app, `${app}window.ready = true;`));
  assert.ok(change('/* @__PURE__ */ create(); const a = 1; use(a);', '/* @__PURE__ */ create(); const a = 1; use(a, a);'));
  const nested = 'const a = /* @__PURE__ */ create(1); use(1);';
  assert.equal(change(nested, nested.replace('create(1)', 'create(2)')), null);
  const impure = 'const a = /* @__PURE__ */ create(start(1)); use(1);';
  assert.ok(change(impure, impure.replace('start(1)', 'start(2)')));
});

test('code missing from the recording counts as executed and any load that ran it is enough', () => {
  const wasExecuted = executedParts([[[0, 100, 1], [10, 50, 0], [20, 30, 1]], [[0, 100, 1], [40, 45, 0]]]);
  assert.equal(executedParts([[[10, 50, 0]]])({start: 60, end: 70}), true);
  assert.equal(executedParts([[[10, 50, 0]]])({start: 12, end: 20}), false);
  assert.equal(wasExecuted({start: 12, end: 18}), true);
  assert.equal(executedParts([[[0, 100, 1], [10, 50, 0], [20, 30, 1]]])({start: 22, end: 28}), true);
});

const conditions = {styles: 'a', tools: 'b'};
const run = (source, changed = {}) => ({script: {path: '/assets/index-12345678.js', source}, conditions: {...conditions, ...changed}});
const recording = (source, ...skipped) => ({complete: true, scripts: [{path: '/assets/index-12345678.js', ranges: without(source, ...skipped)[0]}]});
const outcomes = new Map([['tag/outcome-01', 'passed'], ['badge/outcome-01', 'passed']]);
const recordings = new Map([['tag/outcome-01', recording(app, badgeBody)], ['badge/outcome-01', recording(app, tagBody)]]);
const history = toHistory(run(app), outcomes, recordings);
const ids = [...outcomes.keys()];
const editedTag = app.replace('"plain"', '"simple"');

test('a changed component selects its own scenarios and other conditions select all of them', () => {
  assert.deepEqual([...selectScenarios(history, run(app), ids).keys()], []);
  assert.deepEqual([...selectScenarios(history, run(editedTag), ids).keys()], ['tag/outcome-01']);
  assert.deepEqual([...selectScenarios(history, run(app), [...ids, 'new/outcome-01']).keys()], ['new/outcome-01']);
  assert.deepEqual([...selectScenarios(history, run(editedTag), [...ids, 'new/outcome-01']).keys()], ['tag/outcome-01', 'new/outcome-01']);
  assert.deepEqual([...selectScenarios(null, run(app), ids).keys()], ids);
  assert.deepEqual([...selectScenarios(history, run(app, {styles: 'c'}), ids).values()], ['Changed: styles', 'Changed: styles']);
});

test('only complete recordings of accepted outcomes can be compared later', () => {
  const failed = toHistory(run(app), new Map([...outcomes, ['tag/outcome-01', 'behavior-failed']]), recordings);
  assert.deepEqual(Object.keys(failed.scenarios), ['badge/outcome-01']);
  const incomplete = toHistory(run(app), outcomes, new Map([...recordings, ['badge/outcome-01', {complete: false, scripts: []}]]));
  assert.deepEqual(Object.keys(incomplete.scenarios), ['tag/outcome-01']);
});

test('a scenario that fails without being selected is reported', () => {
  const selected = selectScenarios(history, run(editedTag), ids);
  assert.deepEqual(findMissed(history, selected, new Map([...outcomes, ['tag/outcome-01', 'behavior-failed']])), []);
  const missed = findMissed(history, selected, new Map([...outcomes, ['badge/outcome-01', 'behavior-failed']]));
  assert.deepEqual(missed, [{id: 'badge/outcome-01', before: 'passed', now: 'behavior-failed'}]);
  assert.match(summarize('react', {total: 2, selected, missed}).join('\n'), /1 of 2 [^]*WARNING: 1 scenario[^]*badge\/outcome-01/);
});

test('a stored record is read back and a missing one is not an error', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'krds-executed-code-'));
  try {
    assert.equal(await loadHistory(join(directory, 'react')), null);
    await saveHistory(join(directory, 'react'), history);
    assert.deepEqual(await loadHistory(join(directory, 'react')), history);
    await saveHistory(join(directory, 'react'), {...history, schemaVersion: 0});
    assert.equal(await loadHistory(join(directory, 'react')), null);
  } finally { await rm(directory, {recursive: true, force: true}); }
});
