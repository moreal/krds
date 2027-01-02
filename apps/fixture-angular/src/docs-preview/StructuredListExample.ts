import { Component } from '@angular/core';
import { StructuredList } from '@unofficial-krds/angular/structured-list';

@Component({
  selector: 'docs-structured-list-example',
  standalone: true,
  imports: [StructuredList],
  template: ` <krds-structured-list [columns]="columns" [items]="items" />`,
})
export class StructuredListExample {
  readonly columns = [
    { id: 'deadline', label: '마감일' },
    { id: 'department', label: '담당 부서' },
  ];
  readonly items = [
    {
      id: 'a',
      title: '예제 신청 공고',
      href: '#local-notice-a',
      metadata: { deadline: '2026-11-30', department: '예제 부서' },
    },
    {
      id: 'b',
      title: '다음 신청 공고',
      href: '#local-notice-b',
      metadata: { deadline: '2026-12-31', department: null },
    },
  ];
}
