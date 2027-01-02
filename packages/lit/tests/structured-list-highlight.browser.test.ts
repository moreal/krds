import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
type Host = HTMLElement & { updateComplete: Promise<unknown> };
async function mount(props: Record<string, unknown>) { const host = document.createElement('krds-structured-list') as Host; Object.assign(host, props); document.body.append(host); await host.updateComplete; cleanup.push(() => host.remove()); return host.shadowRoot!; }
test('StructuredList marks highlight terms in titles and metadata without changing names', async () => {
  const root = await mount({ columns: [{ id: 'description', label: '설명' }, { id: 'period', label: '기간' }], items: [{ id: 'one', title: '접근성 점검 가이드', href: '#one', metadata: { description: '키보드 접근성 연습', period: null } }], selection: { ids: [], onChange: () => {} }, highlightTerms: ['접근성', ''] });
  expect([...root.querySelectorAll('mark[data-krds-component="structured-list"][data-krds-part="mark"][part="mark"]')].map(mark => mark.textContent)).toEqual(['접근성', '접근성']);
  expect(root.querySelector('a')?.textContent).toBe('접근성 점검 가이드');
  expect(root.querySelector('input[type="checkbox"]')?.getAttribute('aria-label')).toBe('접근성 점검 가이드 선택');
  expect(root.textContent).toContain('-');
  expect((await mount({ columns: [], items: [{ id: 'two', title: '접근성', metadata: {} }] })).querySelector('mark')).toBeNull();
});
