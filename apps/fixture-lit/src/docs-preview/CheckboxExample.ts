import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class CheckboxExample extends Example {
  override render() {
    return html`
      <docs-form-example
        .control=${html`
          <krds-checkbox
            label="이용약관 동의"
            name="consent"
            value="agreed"
          ></krds-checkbox>
        `}
      ></docs-form-example>
    `;
  }
}
