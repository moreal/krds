import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class QuantityToggleExample extends Example {
  override render() {
    return html`
      <docs-form-example
        .control=${html`
          <krds-quantity-toggle
            label="신청 수량"
            name="quantity"
            unit="개"
            .min=${0}
            .max=${10}
            .step=${1}
            .defaultValue=${2}
          ></krds-quantity-toggle>
        `}
      ></docs-form-example>
    `;
  }
}
