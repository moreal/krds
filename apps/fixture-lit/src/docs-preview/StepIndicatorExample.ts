import { html } from 'lit';
import { Example } from './Example';

export class StepIndicatorExample extends Example {
  override render() {
    return html`
      <krds-step-indicator
        mode="sequential"
        .currentId=${'b'}
        .steps=${[
          { id: 'a', label: '약관 확인' },
          { id: 'b', label: '정보 입력' },
          { id: 'c', label: '신청 완료' },
        ]}
      ></krds-step-indicator>
    `;
  }
}
