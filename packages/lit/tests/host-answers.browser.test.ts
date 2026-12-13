import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
type Host = HTMLElement & { updateComplete: Promise<unknown>; [key: string]: unknown };
const settle = () => new Promise(resolve => setTimeout(resolve, 25));
const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];
const nextAnswer = () => { let call = 0; return () => answers[call++](); };
const trusted = async (node: HTMLElement) => { const { userEvent } = await import('vitest/browser'); await userEvent.click(node); };

test('BackButton navigates only when the host confirmation answers true', async () => {
  const back = document.createElement('krds-back-button') as Host, requests: unknown[] = [];
  Object.assign(back, { canGoBack: true, dirty: true, requestConfirmation: nextAnswer() });
  back.addEventListener('back-request', event => requests.push((event as CustomEvent).detail));
  document.body.append(back); cleanup.push(() => back.remove()); await back.updateComplete;
  const button = back.shadowRoot!.querySelector('button')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    button.click(); await settle();
    expect(requests, `answer ${attempt} keeps the page`).toEqual([]);
  }
  button.click(); await settle();
  expect(requests).toEqual([{ reason: 'confirmed' }]);
});

test('CoachMark advances an action step only when the host verification answers true', async () => {
  const target = document.createElement('button'), boundary = document.createElement('span'), coach = document.createElement('krds-coach-mark') as Host, changes: unknown[] = [];
  target.id = 'answer-target'; target.textContent = '대상'; boundary.id = 'answer-boundary';
  Object.assign(coach, { open: true, startActionId: 'outside', onTargetAction: nextAnswer(), boundaries: [{ targetId: target.id, insertionBoundaryId: boundary.id }], steps: [{ id: 'a', targetId: target.id, title: 'First', instruction: 'Act', requiresAction: true }, { id: 'b', targetId: target.id, title: 'Second', instruction: 'Done' }] });
  coach.addEventListener('step-change', event => changes.push((event as CustomEvent).detail));
  document.body.append(target, boundary, coach); cleanup.push(() => { coach.remove(); target.remove(); boundary.remove(); }); await coach.updateComplete; await settle();
  for (let attempt = 1; attempt < answers.length; attempt++) {
    await trusted(target); await settle();
    expect(changes, `answer ${attempt} keeps the step`).toEqual([]);
  }
  await trusted(target); await settle();
  expect(changes).toEqual([{ id: 'b', reason: 'target-action' }]);
});
