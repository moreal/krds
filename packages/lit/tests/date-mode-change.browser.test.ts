import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
addEventListener('unhandledrejection', event => { if (event.reason instanceof TypeError && /mode/.test(event.reason.message)) event.preventDefault(); });
type Host = HTMLElement & { updateComplete: Promise<unknown>; mode?: string; value?: unknown; label?: string };
const tags = { Calendar: 'krds-calendar', DateInput: 'krds-date-input' };
const changes = [
  ['single to range', { mode: 'single' }, { mode: 'range' }, /date mode/],
  ['uncontrolled to controlled', {}, { value: '2024-02-10' }, /controlled mode/i],
  ['controlled to uncontrolled', { value: '2024-02-10' }, { value: undefined }, /controlled mode/i],
] as const;
async function newModeShown(host: Host, name: keyof typeof tags, change: string) {
  const root = host.shadowRoot!; const settle = () => host.updateComplete.catch(() => {});
  if (name === 'DateInput') { root.querySelector<HTMLButtonElement>('[data-krds-part="trigger"]')?.click(); await settle(); }
  if (change === 'single to range' && name === 'DateInput') return root.querySelectorAll('input[type="text"]').length === 2;
  if (change === 'single to range') {
    for (const date of ['2000-01-10', '2000-01-12']) { root.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.click(); await settle(); }
    return root.querySelectorAll('[data-date][data-krds-state~="selected"]').length > 1;
  }
  if (change === 'uncontrolled to controlled' && name === 'DateInput') return root.querySelector<HTMLInputElement>('input[type="text"]')?.value === '2024-02-10';
  if (change === 'uncontrolled to controlled') return root.querySelector('[data-date="2024-02-10"][data-krds-state~="selected"]') !== null;
  return false;
}

for (const name of ['Calendar', 'DateInput'] as const) for (const [change, before, after, message] of changes)
  test(`${name}: a ${change} change after mount rejects updateComplete with a TypeError and the new mode is not rendered`, async () => {
    const host = Object.assign(document.createElement(tags[name]) as Host, { label: '방문일' }, before);
    document.body.append(host); cleanup.push(() => host.remove()); await host.updateComplete;
    expect(host.shadowRoot!.querySelector('[data-krds-part="root"]')).not.toBeNull();
    Object.assign(host, after);
    const error = await host.updateComplete.then(() => null, (error: unknown) => error);
    expect(error).toBeInstanceOf(TypeError); expect((error as Error).message).toMatch(message);
    expect(await newModeShown(host, name, change)).toBe(false);
  });
