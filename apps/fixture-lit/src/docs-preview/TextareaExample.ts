import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class TextareaExample extends Example {
  override render() {
    return html`
      <docs-form-example .control=${html`
        <krds-textarea label="신청 사유" name="reason" .rows=${5}></krds-textarea>
      `}></docs-form-example>
    `;
  }
}
