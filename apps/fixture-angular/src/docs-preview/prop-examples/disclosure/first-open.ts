import { Component } from '@angular/core';
import { Disclosure } from '@unofficial-krds/angular/disclosure';

@Component({
  selector: 'app-example',
  imports: [Disclosure],
  template: `
    <krds-disclosure
      label="신청 자격 보기"
      contentId="eligibility"
      [defaultOpen]="true"
    >
      만 19세 이상이면 신청할 수 있습니다.
    </krds-disclosure>
  `,
})
export class Example {}
