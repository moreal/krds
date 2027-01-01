import { html } from 'lit';
import { Example } from './Example';

export class StructuredListExample extends Example {
  override render() {
    return html`
      <krds-structured-list
        .items=${[
          {
            id: 'a',
            title: '예제 신청 공고',
            href: '#local-notice-a',
            metadata: [
              { label: '마감일', value: '2026-11-30' },
              { label: '담당 부서', value: '예제 부서' },
            ],
          },
          {
            id: 'b',
            title: '다음 신청 공고',
            href: '#local-notice-b',
            metadata: [{ label: '마감일', value: '2026-12-31' }],
          },
        ]}
      ></krds-structured-list>
    `;
  }
}
