import { afterEach, expect, test } from 'vitest';
import { Errored, createSignal, flush } from 'solid-js';
import { render, type JSX } from '@solidjs/web';
import * as K from '../src';

const cleanups: (() => void)[] = [];
afterEach(() => cleanups.splice(0).reverse().forEach(cleanup => cleanup()));
function mount(view: () => JSX.Element) {
  const host = document.createElement('div');
  document.body.append(host);
  const dispose = render(view, host);
  cleanups.push(() => { dispose(); host.remove(); });
  return host;
}
function boundary(view: () => JSX.Element) {
  return <Errored fallback={error => <p data-testid="error">{String(error())}</p>}>{view()}</Errored>;
}
const reported = (host: ParentNode) => host.querySelector('[data-testid="error"]')?.textContent;

test('a later invalid Button, NativeSelect or Tabs configuration reaches the Errored boundary with its own error', () => {
  const [variant, setVariant] = createSignal<any>('primary');
  const [size, setSize] = createSignal<any>('medium');
  const [orientation, setOrientation] = createSignal<any>('horizontal');
  const button = mount(() => boundary(() => <K.Button variant={variant()}>Go</K.Button>));
  const select = mount(() => boundary(() => <K.NativeSelect label="Choice" options={[{ value: 'a', label: 'A' }]} size={size()}/>));
  const tabs = mount(() => boundary(() => <K.Tabs aria-label="Views" items={[{ value: 'a', label: 'A', content: 'First' }]} orientation={orientation()}/>));
  expect([reported(button), reported(select), reported(tabs)]).toEqual([undefined, undefined, undefined]);
  setVariant('bogus'); setSize('huge'); setOrientation('diagonal'); flush();
  expect([reported(button), reported(select), reported(tabs)]).toEqual(['TypeError: Invalid Button variant', 'TypeError: Invalid NativeSelect size', 'TypeError: Invalid Tabs orientation']);
});

test('a later invalid Calendar, DateInput or Modal configuration reaches the Errored boundary with its own error', () => {
  const [calendarLocale, setCalendarLocale] = createSignal<any>('ko-KR');
  const [inputLocale, setInputLocale] = createSignal<any>('ko-KR');
  const [closeLabel, setCloseLabel] = createSignal('닫기');
  const calendar = mount(() => boundary(() => <K.Calendar label="Date" locale={calendarLocale()}/>));
  const input = mount(() => boundary(() => <K.DateInput label="Date" locale={inputLocale()}/>));
  const modal = mount(() => boundary(() => <K.Modal title="Dialog" defaultOpen={true} closeLabel={closeLabel()}><p>Body</p></K.Modal>));
  expect([reported(calendar), reported(input), reported(modal)]).toEqual([undefined, undefined, undefined]);
  setCalendarLocale('xx-XX'); setInputLocale('xx-XX'); setCloseLabel(' '); flush();
  expect([reported(calendar), reported(input), reported(modal)]).toEqual(['TypeError: Unsupported locale.', 'TypeError: Unsupported locale.', 'TypeError: Modal closeLabel cannot be blank']);
});

test('BackButton treats a rejected host confirmation as declined: no navigation, and the button is no longer busy', async () => {
  const requests: unknown[] = [];
  const host = mount(() => <K.BackButton canGoBack={true} dirty={true} requestConfirmation={() => Promise.reject(new Error('host failed'))} onBackRequest={detail => requests.push(detail)}/>);
  const button = host.querySelector('button')!;
  button.click();
  await new Promise(resolve => setTimeout(resolve, 0));
  expect([requests, button.getAttribute('aria-busy')]).toEqual([[], null]);
});

test('BackButton treats a host confirmation that throws as declined', async () => {
  const requests: unknown[] = [];
  const host = mount(() => <K.BackButton canGoBack={true} dirty={true} requestConfirmation={() => { throw new Error('host failed'); }} onBackRequest={detail => requests.push(detail)}/>);
  const button = host.querySelector('button')!;
  button.click();
  await new Promise(resolve => setTimeout(resolve, 0));
  expect([requests, button.getAttribute('aria-busy')]).toEqual([[], null]);
});

test('CoachMark treats a rejected host target-action verification as not completed', async () => {
  const target = document.createElement('button'); target.id = 'rejected-target';
  const insertion = document.createElement('span'); insertion.id = 'rejected-boundary';
  document.body.append(target, insertion); cleanups.push(() => { target.remove(); insertion.remove(); });
  const changes: unknown[] = [];
  mount(() => <K.CoachMark defaultOpen={true} steps={[{ id: 'a', targetId: target.id, title: 'First', instruction: 'Act', requiresAction: true }, { id: 'b', targetId: target.id, title: 'Second', instruction: 'Done' }]} boundaries={[{ targetId: target.id, insertionBoundaryId: insertion.id }]} startActionId="outside" onTargetAction={() => Promise.reject(new Error('host failed'))} onStepChange={detail => changes.push(detail)}/>);
  await new Promise(resolve => setTimeout(resolve, 0));
  target.click();
  await new Promise(resolve => setTimeout(resolve, 20));
  const part = (name: string) => document.querySelector(`[data-krds-component="coach-mark"][data-krds-part="${name}"]`);
  expect([changes, part('title')?.textContent, part('popover')?.getAttribute('data-krds-state')]).toEqual([[], 'First', '']);
});

test('Tabs renders labels and panel content given as accessors', () => {
  const host = mount(() => <K.Tabs aria-label="Views" items={[{ value: 'a', label: () => <span>Lazy label</span>, content: () => <p>Lazy content</p> }]}/>);
  expect([host.querySelector('[role="tab"]')?.textContent, host.querySelector('[role="tabpanel"]')?.textContent]).toEqual(['Lazy label', 'Lazy content']);
});

for (const name of ['Calendar', 'DateInput'] as const) for (const [change, before, after, message] of [
  ['single to range', { mode: 'single' }, { mode: 'range' }, /date mode/],
  ['uncontrolled to controlled', {}, { value: '2024-02-10' }, /controlled mode/],
  ['controlled to uncontrolled', { value: '2024-02-10' }, { value: undefined }, /controlled mode/],
] as const)
  test(`${name}: a ${change} change after mount reaches the Errored boundary as a TypeError and the component stops rendering`, () => {
    const [props, setProps] = createSignal<Record<string, unknown>>(before);
    const Rendered = K[name] as (props: Record<string, unknown>) => JSX.Element;
    const host = mount(() => boundary(() => <Rendered label="방문일" mode={props().mode} value={props().value}/>));
    expect([reported(host), host.querySelector('[data-krds-part="root"]') !== null]).toEqual([undefined, true]);
    setProps(after); flush();
    expect(reported(host)).toMatch(/^TypeError: /); expect(reported(host)).toMatch(message);
    expect(host.querySelector('[data-krds-part="root"]')).toBeNull();
  });
