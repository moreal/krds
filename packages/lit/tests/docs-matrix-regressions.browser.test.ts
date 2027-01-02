import { afterEach, expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
type Host = HTMLElement & { updateComplete: Promise<unknown>; [key: string]: unknown };
const deepActive = () => { let active = document.activeElement; while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement; return active; };
const frame = () => new Promise(resolve => setTimeout(resolve, 0));

function mountModal(container: ParentNode = document.body) {
  const opener = document.createElement('button'); opener.type = 'button'; opener.textContent = '열기';
  const modal = document.createElement('krds-modal') as Host;
  Object.assign(modal, { open: false, title: '신청 확인', description: '확인 후 닫아 주세요.' });
  modal.addEventListener('open-change', ((event: CustomEvent) => { modal.open = event.detail.open; }) as EventListener);
  opener.addEventListener('click', () => { modal.open = true; });
  container.append(opener, modal);
  cleanup.push(() => { opener.remove(); modal.remove(); });
  return { opener, modal };
}

// WebKit does not focus a pointer-activated button; HTMLElement.click() reproduces that
// "activation without focus" deterministically in every engine.
test('Modal returns focus to a light-DOM opener that was activated without receiving focus (WebKit click)', async () => {
  const { opener, modal } = mountModal();
  document.body.focus();
  opener.click();
  await modal.updateComplete;
  expect(document.activeElement).not.toBe(opener);
  expect(modal.shadowRoot!.querySelector('dialog')!.open).toBe(true);
  await userEvent.keyboard('{Escape}');
  await modal.updateComplete; await frame();
  expect(modal.shadowRoot!.querySelector('dialog')).toBeNull();
  expect(deepActive()).toBe(opener);
});

test('Modal returns focus to a real pointer-clicked opener (WebKit leaves it unfocused)', async () => {
  const { opener, modal } = mountModal();
  await userEvent.click(opener);
  await modal.updateComplete;
  await userEvent.keyboard('{Escape}');
  await modal.updateComplete; await frame();
  expect(deepActive()).toBe(opener);
  await userEvent.unhover(opener);
});

test('Modal returns focus to an opener inside another shadow root that was activated without focus', async () => {
  const outer = document.createElement('div'); document.body.append(outer); cleanup.push(() => outer.remove());
  const shadow = outer.attachShadow({ mode: 'open' });
  const { opener, modal } = mountModal(shadow);
  opener.click();
  await modal.updateComplete;
  await userEvent.keyboard('{Escape}');
  await modal.updateComplete; await frame();
  expect(shadow.activeElement).toBe(opener);
  expect(deepActive()).toBe(opener);
});

test('Modal still returns focus to a keyboard opener and ignores stale clicks from an earlier task', async () => {
  const { opener, modal } = mountModal();
  const stale = document.createElement('button'); stale.textContent = 'stale'; document.body.append(stale); cleanup.push(() => stale.remove());
  stale.click(); await frame();
  opener.focus(); await userEvent.keyboard('{Enter}');
  await modal.updateComplete;
  await userEvent.keyboard('{Escape}');
  await modal.updateComplete; await frame();
  expect(deepActive()).toBe(opener);
});

test('Carousel autoplay advances after connect under real timers without any interaction', async () => {
  const carousel = document.createElement('krds-carousel') as Host;
  Object.assign(carousel, { autoplay: true, intervalMs: 150, items: [{ id: 'a', label: '첫째', content: '1' }, { id: 'b', label: '둘째', content: '2' }, { id: 'c', label: '셋째', content: '3' }] });
  let callbacks = 0; carousel.addEventListener('playing-change', () => { callbacks++; });
  document.body.append(carousel); cleanup.push(() => carousel.remove());
  await carousel.updateComplete;
  const current = () => carousel.shadowRoot!.querySelector('[data-krds-part="slide"][data-krds-state~="active"]')!.getAttribute('aria-label');
  expect(current()).toMatch(/^1 \/ 3/);
  await expect.poll(current, { timeout: 2000 }).toMatch(/^2 \/ 3/);
  expect(callbacks).toBe(0);
  // The visible position lives in the Shadow DOM, so a light-DOM innerText observer cannot see it.
  expect(document.body.innerText).not.toMatch(/\d \/ 3/);
});

test('Modal that starts open returns focus to the control inside the KRDS button named by returnFocusId', async () => {
  const opener = document.createElement('krds-button') as Host; opener.id = 'modal-return'; opener.textContent = '열기';
  const modal = document.createElement('krds-modal') as Host;
  Object.assign(modal, { open: true, title: '확인', returnFocusId: opener.id });
  document.body.append(opener, modal);
  cleanup.push(() => { opener.remove(); modal.remove(); });
  await modal.updateComplete; await frame();
  modal.open = false; await modal.updateComplete; await frame();
  expect(deepActive()).toBe(opener.shadowRoot!.querySelector('button'));
});

test('BottomSheet returns focus to the control that opened it and uses returnFocusId only when that control is gone', async () => {
  const opener = document.createElement('button'); opener.type = 'button'; opener.textContent = '열기';
  const fallback = document.createElement('button'); fallback.type = 'button'; fallback.id = 'sheet-return-fallback'; fallback.textContent = '대체';
  const sheet = document.createElement('krds-bottom-sheet') as Host;
  Object.assign(sheet, { open: false, title: '지역 선택', returnFocusId: fallback.id });
  document.body.append(opener, fallback, sheet);
  cleanup.push(() => { opener.remove(); fallback.remove(); sheet.remove(); });
  await sheet.updateComplete;
  opener.focus(); sheet.open = true; await sheet.updateComplete; await frame();
  expect(deepActive()?.tagName, 'focus enters the sheet').toBe('DIALOG');
  sheet.open = false; await sheet.updateComplete; await frame();
  expect(deepActive(), 'the opener wins over returnFocusId').toBe(opener);
  sheet.open = true; await sheet.updateComplete; await frame();
  opener.remove();
  sheet.open = false; await sheet.updateComplete; await frame();
  expect(deepActive(), 'returnFocusId is the fallback for a removed opener').toBe(fallback);
});

test('BottomSheet is hosted in the modal content and shows its action area only when actions are given', async () => {
  const sheet = document.createElement('krds-bottom-sheet') as Host;
  Object.assign(sheet, { open: true, title: '지역 선택' });
  document.body.append(sheet);
  cleanup.push(() => sheet.remove());
  await sheet.updateComplete;
  const dialog = sheet.shadowRoot!.querySelector('dialog')!;
  const owned = (node: Element): string[] => [...node.children].flatMap(child => { if (!child.hasAttribute('data-krds-part') || !child.getClientRects().length) return owned(child); const inner = owned(child); return [`${child.getAttribute('data-krds-component')}:${child.getAttribute('data-krds-part')}${inner.length ? `[${inner.join(',')}]` : ''}`]; });
  expect([dialog.getAttribute('data-krds-component'), dialog.getAttribute('data-krds-part'), dialog.getAttribute('data-krds-hosts')]).toEqual(['modal', 'content', 'bottom-sheet']);
  expect(owned(dialog).join(',')).toBe('modal:body[bottom-sheet:root[bottom-sheet:handle,bottom-sheet:header[bottom-sheet:title,bottom-sheet:close],bottom-sheet:body]]');
  const button = document.createElement('button'); button.type = 'button'; button.slot = 'actions'; button.textContent = '적용';
  sheet.append(button); await frame(); await sheet.updateComplete;
  expect(owned(dialog).join(','), 'slotted actions open the action area').toMatch(/,modal:actions\[bottom-sheet:actions\]$/);
  expect(button.assignedSlot?.closest('[data-krds-part="actions"]')?.getAttribute('data-krds-component')).toBe('bottom-sheet');
  button.remove(); await frame(); await sheet.updateComplete;
  expect(owned(dialog).join(',')).not.toContain('actions');
  sheet.actions = '선택 완료'; await sheet.updateComplete;
  expect(sheet.shadowRoot!.querySelector('[data-krds-component="bottom-sheet"][data-krds-part="actions"]')!.textContent).toBe('선택 완료');
  expect(owned(dialog).join(','), 'the actions property opens the action area').toMatch(/,modal:actions\[bottom-sheet:actions\]$/);
});
