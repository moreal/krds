import { html } from 'lit';
import { Example } from './Example';

export class ContextualHelpExample extends Example {
  override render() {
    return html`
      <krds-contextual-help
        title="신청 자격 도움말"
        content="신청 자격에 관한 예제 설명입니다."
        trigger-label="신청 자격 도움말"
        placement="bottom-start"
      ></krds-contextual-help>
    `;
  }
}
