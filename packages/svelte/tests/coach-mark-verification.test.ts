import { afterEach, expect, test, vi } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import { CoachMark } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
const steps = [{ id: 'one', targetId: 'verify-target', insertionBoundaryId: 'verify-after', title: '이름 입력', instruction: '이름을 입력하세요', requiresAction: true }, { id: 'two', targetId: 'verify-target', insertionBoundaryId: 'verify-after', title: '저장', instruction: '저장하세요' }];
async function tour(onTargetAction: () => boolean | Promise<boolean>) {
  const target = document.createElement('button'), boundary = document.createElement('span'), host = document.createElement('div');
  target.id = 'verify-target'; target.textContent = '대상'; boundary.id = 'verify-after'; document.body.append(target, boundary, host);
  const onStepChange = vi.fn();
  const app = mount(CoachMark, { target: host, props: { steps, open: true, startActionId: 'verify-start', onTargetAction, onStepChange } });
  cleanup.push(async () => { await unmount(app); target.remove(); boundary.remove(); host.remove(); }); await tick();
  return { target, onStepChange };
}
const settle = () => new Promise(resolve => setTimeout(resolve, 25));

test('CoachMark advances an action-gated step when the host verifier accepts the target action', async () => {
  const { target, onStepChange } = await tour(async () => true);
  target.click(); await settle();
  expect(onStepChange.mock.calls).toEqual([[{ id: 'two', reason: 'target-action' }]]);
});

for (const [name, verifier] of [['declines', async () => false], ['answers a non-boolean', () => 'yes' as unknown as boolean], ['rejects', () => Promise.reject(new Error('검증 실패'))], ['throws', () => { throw new Error('검증 실패'); }]] as const)
  test(`CoachMark keeps the step and accepts a later action when the host verifier ${name}`, async () => {
    let accept = false; const verify = vi.fn(() => accept ? true : verifier());
    const { target, onStepChange } = await tour(verify);
    target.click(); await settle();
    expect(onStepChange).not.toHaveBeenCalled();
    accept = true; target.click(); await settle();
    expect([verify.mock.calls.length, onStepChange.mock.calls]).toEqual([2, [[{ id: 'two', reason: 'target-action' }]]]);
  });
