import { afterEach, expect, test, vi } from 'vitest';
import { createApp, h, nextTick, type Component } from 'vue';
import { CoachMark, DateInput, Favicon, HelpPanel, MainMenu, PageFrame, QuantityToggle } from '../src/index';
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); vi.restoreAllMocks(); });
function mount(render: () => ReturnType<typeof h>) {
  const host = document.createElement('div'); document.body.append(host);
  const app = createApp({ render }); app.mount(host);
  cleanup.push(() => { app.unmount(); host.remove(); }); return host;
}
const settle = () => new Promise(resolve => setTimeout(resolve, 25));

const coachSteps = [{ id: 'one', targetId: 'verify-target', insertionBoundaryId: 'verify-after', title: '이름 입력', instruction: '이름을 입력하세요', requiresAction: true }, { id: 'two', targetId: 'verify-target', insertionBoundaryId: 'verify-after', title: '저장', instruction: '저장하세요' }];
async function tour(onTargetAction: () => boolean | Promise<boolean>) {
  const target = document.createElement('button'), boundary = document.createElement('span');
  target.id = 'verify-target'; target.textContent = '대상'; boundary.id = 'verify-after'; document.body.append(target, boundary);
  cleanup.push(() => { target.remove(); boundary.remove(); });
  const onStepChange = vi.fn();
  mount(() => h(CoachMark as Component, { steps: coachSteps, open: true, startActionId: 'verify-start', onTargetAction, onStepChange }));
  await settle();
  return { target, onStepChange };
}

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
    expect(document.querySelector('[data-krds-component="coach-mark"][data-krds-part="root"]')?.getAttribute('data-krds-state')).toBe('open current-step');
    accept = true; target.click(); await settle();
    expect([verify.mock.calls.length, onStepChange.mock.calls]).toEqual([2, [[{ id: 'two', reason: 'target-action' }]]]);
  });

test('HelpPanel keeps focus on the same control when the desktop aside becomes the narrow dialog', async () => {
  const listeners = new Set<() => void>(); let matches = false;
  const native = window.matchMedia.bind(window);
  vi.spyOn(window, 'matchMedia').mockImplementation(query => query.includes('max-width') ? ({ ...native(query), get matches() { return matches; }, addEventListener: (_: string, listener: () => void) => listeners.add(listener), removeEventListener: (_: string, listener: () => void) => listeners.delete(listener) } as unknown as MediaQueryList) : native(query));
  mount(() => h(HelpPanel as Component, { defaultOpen: true, topics: [{ id: 'name', title: '이름', content: '도움말', relatedLinks: [] }] }));
  await settle();
  const close = () => document.querySelector<HTMLButtonElement>('[data-krds-component="help-panel"][data-krds-part="close"]')!;
  expect(close().closest('aside')).not.toBeNull();
  close().focus();
  matches = true; for (const listener of listeners) listener(); await settle();
  expect(close().closest('[role="dialog"]')).not.toBeNull();
  expect(document.activeElement).toBe(close());
});

async function rangeDraft(start: string, end: string) {
  const host = mount(() => h(DateInput as Component, { mode: 'range', label: '방문 기간', withCalendar: false }));
  await nextTick();
  const [first, second] = [...host.querySelectorAll<HTMLInputElement>('input[type="text"]')];
  first!.value = start; first!.dispatchEvent(new Event('input'));
  second!.value = end; second!.dispatchEvent(new Event('input'));
  second!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  await settle();
  return [first!, second!].map(field => [field.getAttribute('aria-invalid'), field.validationMessage !== '']);
}

test('DateInput marks both range fields invalid for a reversed range and only the missing field for an incomplete one', async () => {
  expect(await rangeDraft('2024-02-18', '2024-02-12')).toEqual([['true', true], ['true', true]]);
  cleanup.splice(0).forEach(callback => callback());
  expect(await rangeDraft('2024-02-18', '')).toEqual([[null, false], ['true', true]]);
});

test('QuantityToggle without a name still returns to its default when its form resets', async () => {
  const host = mount(() => h('form', [h(QuantityToggle as Component, { label: '인원', defaultValue: 2 })]));
  await nextTick();
  host.querySelector<HTMLButtonElement>('[data-krds-part="increment"]')!.click(); await nextTick();
  const output = host.querySelector('output')!;
  expect(output.textContent).toBe('3');
  host.querySelector('form')!.reset(); await settle();
  expect(output.textContent).toBe('2');
});

test('Favicon renders nothing in the body while it owns its head links', async () => {
  const host = mount(() => h(Favicon as Component, { light: { href: '/local-assets/specimen-icon-light.svg', type: 'image/svg+xml', sizes: 'any' } }));
  await nextTick();
  expect([host.childElementCount, host.textContent]).toEqual([0, '']);
  expect(document.head.querySelectorAll('link[data-krds-favicon]')).toHaveLength(1);
});

test('Header keeps the only mobile trigger: its MainMenu renders no fallback trigger, while a standalone MainMenu still does', async () => {
  const native = window.matchMedia.bind(window);
  vi.spyOn(window, 'matchMedia').mockImplementation(query => query.includes('max-width') ? ({ ...native(query), matches: true, addEventListener() {}, removeEventListener() {} } as MediaQueryList) : native(query));
  const items = [{ id: 'home', label: '홈', href: '/local/home' }];
  const header = mount(() => h(PageFrame as Component, { governmentService: false, header: { home: { href: '/local/home', label: '홈', logo: { src: '/local-assets/specimen-logo.svg', alt: '서비스' } }, utilityItems: [], mainNavigation: items, mobileTriggerId: 'header-menu-open' } }, () => '본문'));
  const menu = mount(() => h(MainMenu as Component, { items }));
  await settle();
  const triggers = (root: Element) => [...root.querySelectorAll('[data-krds-part="mobile-trigger"]')].map(node => node.getAttribute('data-krds-component'));
  expect(triggers(header)).toEqual(['header']);
  expect(triggers(menu)).toEqual(['main-menu']);
});
