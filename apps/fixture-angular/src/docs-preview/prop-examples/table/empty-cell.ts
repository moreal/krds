import { Component } from '@angular/core';
import { Table } from '@unofficial-krds/angular/table';

@Component({
  selector: 'app-example',
  imports: [Table],
  template: `
    <krds-table
      caption="증명서별 수수료와 처리 기간"
      rowHeaderColumnId="name"
      [columns]="[
        { id: 'name', label: '서비스', kind: 'text' },
        { id: 'fee', label: '수수료(원)', kind: 'number' },
        { id: 'days', label: '처리 기간(일)', kind: 'number' },
      ]"
      [rows]="[
        { id: 'copy', cells: { name: '주민등록등본', fee: 400, days: 1 } },
        { id: 'move', cells: { name: '전입신고', fee: null, days: 1 } },
      ]"
    />
  `,
})
export class Example {}
