import { html } from 'lit';
import { Example } from './Example';

export class TooltipExample extends Example {
  override render() {
    return html`
      <krds-tooltip
        text="신청 도움말을 엽니다"
        .triggerLabel=${'신청 도움말'}
        .triggerId=${'help-trigger'}
        .textId=${'help-tooltip'}
        placement="bottom-start"
      ></krds-tooltip>
    `;
  }
}
