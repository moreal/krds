import { html } from 'lit';
import { Example } from './Example';

export class StepIndicatorExample extends Example {
  override render() {
    return html`
      <krds-step-indicator
        mode="sequential"
        .steps=${[
          { id: 'a', label: '약관 확인', status: 'complete' },
          { id: 'b', label: '정보 입력', status: 'current' },
          { id: 'c', label: '신청 완료', status: 'pending' },
        ]}
      ></krds-step-indicator>
    `;
  }
}
