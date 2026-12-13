import { afterEach, expect, test, vi } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import { userEvent } from 'vitest/browser';
import { BottomSheet, Modal } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
async function show(component: typeof BottomSheet | typeof Modal, props: Record<string, unknown>) {
  const host = document.createElement('div'); document.body.append(host);
  const app = mount(component as typeof BottomSheet, { target: host, props: props as never });
  cleanup.push(async () => { await unmount(app); host.remove(); }); await tick();
  return host;
}
const naming = (dialog: HTMLElement) => [dialog.getAttribute('aria-labelledby'), dialog.getAttribute('aria-describedby')].map(id => id ? document.getElementById(id)?.textContent : null);

test('BottomSheet names its dialog with its own title and description, rendered once', async () => {
  await show(BottomSheet, { title: '지역 선택', description: '예제 지역을 선택하세요', defaultOpen: true });
  const dialog = document.querySelector<HTMLElement>('dialog')!;
  expect(naming(dialog)).toEqual(['지역 선택', '예제 지역을 선택하세요']);
  expect([...dialog.querySelectorAll('h2')].map(node => node.getAttribute('data-krds-component'))).toEqual(['bottom-sheet']);
  expect(dialog.querySelector('[data-krds-component="modal"][data-krds-part="description"]')).toBeNull();
});

test('Modal renders its own title and description when no sheet composes it', async () => {
  await show(Modal, { title: '확인', description: '계속할까요?', defaultOpen: true, titleId: 'own-title' });
  const dialog = document.querySelector<HTMLElement>('dialog')!;
  expect(naming(dialog)).toEqual(['확인', '계속할까요?']);
  expect([...dialog.querySelectorAll('h2')].map(node => node.getAttribute('data-krds-component'))).toEqual(['modal']);
});

test('BottomSheet reports Escape and its close control as distinct dismiss reasons', async () => {
  const changed = vi.fn();
  await show(BottomSheet, { title: '지역 선택', open: true, onOpenChange: changed });
  await userEvent.keyboard('{Escape}'); await tick();
  document.querySelector<HTMLButtonElement>('[data-krds-component="bottom-sheet"][data-krds-part="close"]')!.click(); await tick();
  expect(changed.mock.calls).toEqual([[{ open: false, reason: 'escape' }], [{ open: false, reason: 'close' }]]);
});
