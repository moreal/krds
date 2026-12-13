import { afterEach, expect, test } from 'vitest';
import { flushSync, mount, unmount } from 'svelte';
import DateModeBoundary from './DateModeBoundary.svelte';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
const changes = [
  ['single to range', { mode: 'single' }, { mode: 'range' }, /date mode/],
  ['uncontrolled to controlled', {}, { value: '2024-02-10' }, /control mode/],
  ['controlled to uncontrolled', { value: '2024-02-10' }, { value: undefined }, /control mode/],
] as const;

for (const name of ['Calendar', 'DateInput'] as const) for (const [change, before, after, message] of changes)
  test(`${name}: a ${change} change after mount reaches svelte:boundary as a TypeError and the component stops rendering`, async () => {
    const host = document.createElement('div'); document.body.append(host); const caught: unknown[] = [];
    const state = $state<{ props: Record<string, unknown> }>({ props: before });
    const app = mount(DateModeBoundary, { target: host, props: { name, caught, get props() { return state.props; } } });
    cleanup.push(async () => { await unmount(app); host.remove(); }); flushSync();
    expect([caught, host.querySelector('[data-krds-part="root"]') !== null]).toEqual([[], true]);
    state.props = after; flushSync();
    expect(caught).toHaveLength(1); expect(caught[0]).toBeInstanceOf(TypeError); expect((caught[0] as Error).message).toMatch(message);
    expect(host.querySelector('[data-krds-part="root"]')).toBeNull();
  });
