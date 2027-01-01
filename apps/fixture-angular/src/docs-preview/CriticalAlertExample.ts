import { Component } from '@angular/core';
import { CriticalAlert } from '@unofficial-krds/angular/critical-alert';

@Component({
  selector: 'docs-critical-alert-example',
  standalone: true,
  imports: [CriticalAlert],
  template: ` <krds-critical-alert
    urgency="high"
    label="긴급 안내"
    message="예제 점검으로 신청이 잠시 중단됩니다."
    [details]="details"
  />`,
})
export class CriticalAlertExample {
  readonly details = {
    href: '#local-maintenance',
    label: '점검 상세 안내',
    destinationTitle: '점검 상세 안내',
  };
}
