import { html } from 'lit';
import { Example } from './Example';

export class TabsExample extends Example {
  override render() {
    return html`
      <krds-tabs
        label="안내"
        .items=${[
          { value: 'overview', label: '개요', content: '개요 내용' },
          { value: 'details', label: '상세', content: '상세 내용' },
        ]}
      ></krds-tabs>
    `;
  }
}
