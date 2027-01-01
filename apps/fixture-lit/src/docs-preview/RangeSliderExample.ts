import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class RangeSliderExample extends Example {
  override render() {
    return html`
      <docs-form-example
        .control=${html`
          <krds-range-slider
            label="예제 비율"
            name="ratio"
            .min=${0}
            .max=${100}
            .step=${10}
            .defaultValue=${50}
          ></krds-range-slider>
        `}
      ></docs-form-example>
    `;
  }
}
