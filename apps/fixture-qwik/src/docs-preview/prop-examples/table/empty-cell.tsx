import { component$ } from '@builder.io/qwik';
import { Table } from '@unofficial-krds/qwik/table';

export const Example = component$(() => (
  <Table
    caption="증명서별 수수료와 처리 기간"
    rowHeaderColumnId="name"
    columns={[
      { id: 'name', label: '서비스', kind: 'text' },
      { id: 'fee', label: '수수료(원)', kind: 'number' },
      { id: 'days', label: '처리 기간(일)', kind: 'number' },
    ]}
    rows={[
      { id: 'copy', cells: { name: '주민등록등본', fee: 400, days: 1 } },
      { id: 'move', cells: { name: '전입신고', fee: null, days: 1 } },
    ]}
  />
));
