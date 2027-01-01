import { html } from 'lit';
import { Example } from './Example';

export class DisclosureExample extends Example {
  override render() {
    return html`
      <krds-disclosure label="신청 도움말" content-id="application-help"
        >신청서를 작성하는 방법입니다.</krds-disclosure
      >
    `;
  }
}
