import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class SwitchExample extends Example {
  override render() {
    return html`
      <docs-form-example .control=${html`
        <krds-switch label="예제 알림 받기" name="notification"></krds-switch>
      `}></docs-form-example>
    `;
  }
}
