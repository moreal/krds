import { html } from 'lit';
import { Example } from './Example';

export class CriticalAlertExample extends Example {
  override render() {
    return html`
      <krds-critical-alert
        urgency="high"
        label="긴급 안내"
        message="예제 점검으로 신청이 잠시 중단됩니다."
        .details=${{ href: '#local-maintenance', label: '점검 상세 안내', destinationTitle: '점검 상세 안내' }}
      ></krds-critical-alert>
    `;
  }
}
