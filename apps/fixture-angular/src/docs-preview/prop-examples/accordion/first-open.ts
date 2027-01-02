import { Component } from '@angular/core';
import { Accordion } from '@unofficial-krds/angular/accordion';

@Component({
  selector: 'app-example',
  imports: [Accordion],
  template: `
    <krds-accordion
      [defaultOpenIds]="['eligibility']"
      [items]="[
        { id: 'eligibility', title: '신청 자격', content: '만 19세 이상이면 신청할 수 있습니다.' },
        { id: 'documents', title: '제출 서류', content: '신분증 사본이 필요합니다.' },
      ]"
    />
  `,
})
export class Example {}
