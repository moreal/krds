import { afterEach, expect, test } from 'vitest';
import { createApp, h, nextTick, shallowRef } from 'vue';
import { Calendar, DateInput } from '../src/index';
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
const components = { Calendar, DateInput };
const changes = [
  ['single to range', { mode: 'single' }, { mode: 'range' }, /date mode/],
  ['uncontrolled to controlled', {}, { value: '2024-02-10' }, /controlled mode/i],
  ['controlled to uncontrolled', { value: '2024-02-10' }, { value: undefined }, /controlled mode/i],
] as const;
async function newModeShown(host: HTMLElement, name: keyof typeof components, change: string) {
  if (name === 'DateInput') { host.querySelector<HTMLButtonElement>('[data-krds-part="trigger"]')?.click(); await nextTick(); }
  if (change === 'single to range' && name === 'DateInput') return host.querySelectorAll('input[type="text"]').length === 2;
  if (change === 'single to range') {
    for (const date of ['2000-01-10', '2000-01-12']) { host.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.click(); await nextTick(); }
    return host.querySelectorAll('[data-date][data-krds-state~="selected"]').length > 1;
  }
  if (change === 'uncontrolled to controlled' && name === 'DateInput') return host.querySelector<HTMLInputElement>('input[type="text"]')?.value === '2024-02-10';
  if (change === 'uncontrolled to controlled') return host.querySelector('[data-date="2024-02-10"][data-krds-state~="selected"]') !== null;
  return false;
}

for (const name of ['Calendar', 'DateInput'] as const) for (const [change, before, after, message] of changes)
  test(`${name}: a ${change} change after mount reaches app.config.errorHandler as a TypeError and the new mode is not rendered`, async () => {
    const host = document.createElement('div'); document.body.append(host); const errors: unknown[] = [];
    const props = shallowRef<Record<string, unknown>>(before);
    const app = createApp({ render: () => h(components[name], { label: '방문일', ...props.value }) });
    app.config.errorHandler = error => { errors.push(error); }; app.config.warnHandler = () => {}; app.mount(host);
    cleanup.push(() => { app.unmount(); host.remove(); }); await nextTick();
    expect([errors, host.querySelector('[data-krds-part="root"]') !== null]).toEqual([[], true]);
    props.value = after; await nextTick(); await nextTick();
    expect(errors[0]).toBeInstanceOf(TypeError); expect((errors[0] as Error).message).toMatch(message);
    expect(errors.filter(error => !(error instanceof TypeError))).toEqual([]);
    expect(await newModeShown(host, name, change)).toBe(false);
  });
