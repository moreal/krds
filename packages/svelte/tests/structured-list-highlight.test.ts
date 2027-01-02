import { afterEach, expect, test } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import { StructuredList } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
async function show(props: Record<string, unknown>) { const host = document.createElement('div'); document.body.append(host); const app = mount(StructuredList, { target: host, props: props as never }); cleanup.push(async () => { await unmount(app); host.remove(); }); await tick(); return host; }
test('StructuredList marks highlight terms in titles and metadata without changing names', async () => {
  const host = await show({ columns: [{ id: 'description', label: '설명' }, { id: 'period', label: '기간' }], items: [{ id: 'one', title: '접근성 점검 가이드', href: '#one', metadata: { description: '키보드 접근성 연습', period: null } }], selection: { ids: [], onChange: () => {} }, highlightTerms: ['접근성', ''] });
  expect([...host.querySelectorAll('mark[data-krds-component="structured-list"][data-krds-part="mark"]')].map(mark => mark.textContent)).toEqual(['접근성', '접근성']);
  expect(host.querySelector('a')?.textContent).toBe('접근성 점검 가이드');
  expect(host.querySelector('input[type="checkbox"]')?.getAttribute('aria-label')).toBe('접근성 점검 가이드 선택');
  expect(host.textContent).toContain('-');
  expect((await show({ columns: [], items: [{ id: 'two', title: '접근성', metadata: {} }] })).querySelector('mark')).toBeNull();
});
