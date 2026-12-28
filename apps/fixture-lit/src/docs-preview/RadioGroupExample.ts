import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class RadioGroupExample extends Example {
  override render() {
    return html`
      <docs-form-example .control=${html`
        <krds-radio-group
          label="거주 지역"
          name="region"
          .options=${[
            { value: 'seoul', label: '서울' },
            { value: 'busan', label: '부산' },
            { value: 'jeju', label: '제주', disabled: true },
          ]}
        ></krds-radio-group>
      `}></docs-form-example>
    `;
  }
}
