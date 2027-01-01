import { html } from 'lit';
import { Example } from './Example';

export class TextListExample extends Example {
  override render() {
    return html`
      <krds-text-list
        ordered
        .items=${[
          { id: 'one', content: '신청 조건 확인' },
          { id: 'two', content: '제출 서류 준비' },
        ]}
      ></krds-text-list>
    `;
  }
}
