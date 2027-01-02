import { TestBed } from '@angular/core/testing';
import { expect, test } from 'vitest';
import { StructuredList } from '../src/lib/components/structured-list/structured-list';
function mount(inputs: Record<string, unknown>) {
  const fixture = TestBed.createComponent(StructuredList);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges(); document.body.append(fixture.nativeElement);
  return fixture.nativeElement as HTMLElement;
}
const columns = [{ id: 'description', label: '설명' }, { id: 'period', label: '기간' }];
const items = [{ id: 'one', title: '접근성 점검 가이드', href: '#one', metadata: { description: '키보드 접근성 연습', period: null } }];
for (const variant of ['list', 'table'] as const) test(`StructuredList ${variant} marks highlight terms in titles and metadata without changing names`, () => {
  const host = mount({ columns, items, variant, selection: { ids: [], onChange: () => {} }, highlightTerms: ['접근성', ''] });
  expect([...host.querySelectorAll('mark[data-krds-component="structured-list"][data-krds-part="mark"]')].map(mark => mark.textContent)).toEqual(['접근성', '접근성']);
  expect(host.querySelector('a')?.textContent).toBe('접근성 점검 가이드');
  expect(host.querySelector('input[type="checkbox"]')?.getAttribute('aria-label')).toBe('접근성 점검 가이드 선택');
  expect(host.textContent).toContain('-');
  expect(mount({ columns: [], items: [{ id: 'two', title: '접근성', metadata: {} }], variant }).querySelector('mark')).toBeNull();
});
