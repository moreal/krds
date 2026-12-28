import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareResults, firstDifference, snapshotWithDialogsLast } from './native-previews/parity.mjs';

const result = (snapshot, overrides = {}) => ({ steps: [{ label: 'first screen', snapshot, screenshot: Buffer.from('same') }], hash: '', errors: [], ...overrides });

test('a dialog is read last, wherever a framework renders it', () => {
  const inline = '- button "열기"\n- dialog "확인":\n  - paragraph: 내용\n- status: 닫힘';
  const atTheEnd = '- button "열기"\n- status: 닫힘\n- dialog "확인":\n  - paragraph: 내용';
  assert.equal(snapshotWithDialogsLast(inline), snapshotWithDialogsLast(atTheEnd));
});

test('the return button is not part of the example', () => {
  assert.equal(snapshotWithDialogsLast('- status: 완료\n- button "문서로 돌아가기"'), '- status: 완료');
});

test('the first differing line is named', () => {
  assert.equal(firstDifference('- a\n- b', '- a\n- c'), 'line 2: expected "- b", got "- c"');
  assert.equal(firstDifference('- a', '- a\n- b'), 'line 2: expected "(nothing)", got "- b"');
});

test('content, destination, errors and missing steps are all reported', async () => {
  assert.deepEqual(await compareResults(null, result('- a'), result('- a')), []);
  assert.equal((await compareResults(null, result('- a'), result('- b', { hash: '#local-home', errors: ['boom'] }))).length, 3);
  assert.equal((await compareResults(null, result('- a'), result('- a', { steps: [] }))).length, 1);
  assert.deepEqual(await compareResults(null, result('- a'), { failure: 'timeout' }), ['timeout']);
});
