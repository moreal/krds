import { afterEach, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createRoot } from 'react-dom/client';
import { act, useState, type ReactNode } from 'react';
import { BackButton, BottomSheet, CoachMark, ContextualHelp, Modal, Tooltip } from '../src/index';
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
async function mount(view: ReactNode) { const host = document.createElement('div'); document.body.append(host); const root = createRoot(host); await act(async () => root.render(view)); cleanup.push(() => { act(() => root.unmount()); host.remove(); }); return host; }
const settle = () => act(async () => { await new Promise(resolve => setTimeout(resolve, 20)); });
const dialogNamed = (name: string) => [...document.querySelectorAll('[role="dialog"]')].find(node => node.getAttribute('aria-labelledby') && document.getElementById(node.getAttribute('aria-labelledby')!)?.textContent === name) ?? null;

const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];
const nextAnswer = () => { let call = 0; return () => answers[call++]() as boolean | Promise<boolean>; };

test('BackButton navigates only when the host confirmation answers true', async () => {
  const navigate = vi.fn();
  const host = await mount(<BackButton canGoBack dirty requestConfirmation={nextAnswer()} onBackRequest={navigate} />);
  const button = host.querySelector('button')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    await userEvent.click(button); await settle();
    expect(navigate, `answer ${attempt} keeps the page`).not.toHaveBeenCalled();
    expect(button.getAttribute('aria-busy')).toBeNull();
  }
  await userEvent.click(button); await settle();
  expect(navigate).toHaveBeenCalledExactlyOnceWith({ reason: 'confirmed' });
});

test('CoachMark advances an action step only when the host verification answers true', async () => {
  const changes = vi.fn();
  const steps = [{ id: 'save', targetId: 'save-target', title: '저장', instruction: '저장을 누르세요', requiresAction: true }, { id: 'done', targetId: 'save-target', title: '완료', instruction: '끝' }];
  const host = await mount(<><button id="save-target" type="button">저장하기</button><div id="save-boundary" /><CoachMark steps={steps} boundaries={[{ targetId: 'save-target', insertionBoundaryId: 'save-boundary' }]} defaultOpen onStepChange={changes} onTargetAction={nextAnswer()} /></>);
  const target = host.querySelector<HTMLButtonElement>('#save-target')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    await userEvent.click(target); await settle();
    expect(changes, `answer ${attempt} keeps the step`).not.toHaveBeenCalled();
    expect(document.querySelector('[data-krds-component="coach-mark"][data-krds-part="title"]')?.textContent).toBe('저장');
    expect(document.querySelector('[data-krds-component="coach-mark"][data-krds-part="root"]')?.getAttribute('data-krds-state')).not.toContain('waiting');
  }
  await userEvent.click(target); await settle();
  expect(changes).toHaveBeenCalledExactlyOnceWith({ id: 'done', reason: 'target-action' });
});

test('BottomSheet opened by its host returns focus to the control that had focus', async () => {
  function Host() { const [open, setOpen] = useState(false); return <><button type="button" id="host-open" onClick={() => setOpen(true)}>시트 열기</button><BottomSheet open={open} onOpenChange={({ open }) => setOpen(open)} title="호스트 시트">내용</BottomSheet></>; }
  const host = await mount(<Host />);
  const opener = host.querySelector<HTMLButtonElement>('#host-open')!;
  await userEvent.click(opener);
  expect(dialogNamed('호스트 시트')).not.toBeNull();
  expect(document.activeElement).not.toBe(opener);
  await userEvent.click(document.querySelector<HTMLButtonElement>('[data-krds-component="bottom-sheet"][data-krds-part="close"]')!);
  expect(dialogNamed('호스트 시트')).toBeNull();
  expect(document.activeElement).toBe(opener);
});

test('BottomSheet opened from its trigger slot returns focus to that trigger', async () => {
  const host = await mount(<BottomSheet trigger={<button type="button" id="slot-open">슬롯 열기</button>} title="슬롯 시트">내용</BottomSheet>);
  const opener = host.querySelector<HTMLButtonElement>('#slot-open')!;
  await userEvent.click(opener);
  expect(dialogNamed('슬롯 시트')).not.toBeNull();
  await userEvent.keyboard('{Escape}');
  expect(dialogNamed('슬롯 시트')).toBeNull();
  expect(document.activeElement).toBe(opener);
});

test('A Tooltip inside a BottomSheet takes the first Escape and the sheet the second', async () => {
  const sheet = vi.fn();
  await mount(<BottomSheet defaultOpen onOpenChange={sheet} title="도움말 시트"><Tooltip text="시트 안내" triggerLabel="시트 정보" triggerId="sheet-tip" textId="sheet-tip-text"><button type="button">시트 정보</button></Tooltip></BottomSheet>);
  const trigger = document.getElementById('sheet-tip')!;
  await userEvent.click(trigger);
  expect(document.getElementById('sheet-tip-text')?.closest('[hidden]')).toBeNull();
  await userEvent.keyboard('{Escape}');
  expect(sheet).not.toHaveBeenCalled();
  expect(dialogNamed('도움말 시트')).not.toBeNull();
  await userEvent.keyboard('{Escape}');
  expect(sheet).toHaveBeenCalledExactlyOnceWith({ open: false, reason: 'escape' });
});

test('An open ContextualHelp inside a Modal takes the first Escape and the Modal the second', async () => {
  const modal = vi.fn();
  await mount(<Modal defaultOpen title="도움말 대화상자" onOpenChange={modal}><ContextualHelp title="도움말" content="설명" triggerLabel="도움말 열기" /></Modal>);
  const trigger = document.querySelector<HTMLButtonElement>('[data-krds-component="contextual-help"][data-krds-part="trigger"]')!;
  await userEvent.click(trigger);
  expect(document.querySelector('[data-krds-component="contextual-help"][data-krds-part="popover"]')).not.toBeNull();
  await userEvent.keyboard('{Escape}');
  expect(document.querySelector('[data-krds-component="contextual-help"][data-krds-part="popover"]')).toBeNull();
  expect(modal).not.toHaveBeenCalled();
  await userEvent.keyboard('{Escape}');
  expect(modal).toHaveBeenCalledExactlyOnceWith({ open: false });
});
