import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class NativeSelectExample extends Example {
  override render() {
    return html`
      <docs-form-example
        .control=${html`
          <krds-native-select
            label="지역"
            name="region"
            default-value="seoul"
            .options=${[
              { value: 'seoul', label: '서울' },
              { value: 'busan', label: '부산' },
            ]}
          ></krds-native-select>
        `}
      ></docs-form-example>
    `;
  }
}
