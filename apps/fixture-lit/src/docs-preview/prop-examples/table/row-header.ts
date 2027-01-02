import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-table
    .caption=${'증명서별 수수료와 처리 기간'}
    .rowHeaderColumnId=${'name'}
    .columns=${[
      { id: 'name', label: '서비스', kind: 'text' },
      { id: 'fee', label: '수수료(원)', kind: 'number' },
      { id: 'days', label: '처리 기간(일)', kind: 'number' },
    ]}
    .rows=${[
      { id: 'copy', cells: { name: '주민등록등본', fee: 400, days: 1 } },
      { id: 'family', cells: { name: '가족관계증명서', fee: 1000, days: 2 } },
    ]}
  ></krds-table>
`;
