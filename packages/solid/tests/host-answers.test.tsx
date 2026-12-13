import { afterEach, expect, test } from 'vitest';
import { render, type JSX } from '@solidjs/web';
import * as K from '../src';

const cleanups: (() => void)[] = [];
afterEach(() => cleanups.splice(0).reverse().forEach(cleanup => cleanup()));
function mount(view: () => JSX.Element) { const host = document.createElement('div'); document.body.append(host); const dispose = render(view, host); cleanups.push(() => { dispose(); host.remove(); }); return host; }
const settle = () => new Promise(resolve => setTimeout(resolve, 20));
const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];
const nextAnswer = () => { let call = 0; return () => answers[call++]() as boolean | Promise<boolean>; };

test('BackButton navigates only when the host confirmation answers true', async () => {
  const requests: unknown[] = [], ask = nextAnswer();
  const button = mount(() => <K.BackButton canGoBack={true} dirty={true} requestConfirmation={ask} onBackRequest={detail => requests.push(detail)}/>).querySelector('button')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    button.click(); await settle();
    expect(requests, `answer ${attempt} keeps the page`).toEqual([]);
  }
  button.click(); await settle();
  expect(requests).toEqual([{ reason: 'confirmed' }]);
});

test('CoachMark advances an action step only when the host verification answers true', async () => {
  const target = document.createElement('button'); target.id = 'answer-target';
  const insertion = document.createElement('span'); insertion.id = 'answer-boundary';
  document.body.append(target, insertion); cleanups.push(() => { target.remove(); insertion.remove(); });
  const changes: unknown[] = [], verify = nextAnswer();
  mount(() => <K.CoachMark defaultOpen={true} steps={[{ id: 'a', targetId: target.id, title: 'First', instruction: 'Act', requiresAction: true }, { id: 'b', targetId: target.id, title: 'Second', instruction: 'Done' }]} boundaries={[{ targetId: target.id, insertionBoundaryId: insertion.id }]} startActionId="outside" onTargetAction={verify} onStepChange={detail => changes.push(detail)}/>);
  await settle();
  for (let attempt = 1; attempt < answers.length; attempt++) {
    target.click(); await settle();
    expect(changes, `answer ${attempt} keeps the step`).toEqual([]);
  }
  target.click(); await settle();
  expect(changes).toEqual([{ id: 'b', reason: 'target-action' }]);
});
