import { Component } from '@angular/core';
import { Accordion } from '@unofficial-krds/angular/accordion';

@Component({
  selector: 'docs-accordion-example',
  standalone: true,
  imports: [Accordion],
  template: `
    <krds-accordion multiple [items]="items" />`,
})
export class AccordionExample {
  readonly items = [
    { id: 'eligibility', title: '신청 자격', content: '예제 신청 자격 안내' },
    { id: 'documents', title: '제출 서류', content: '예제 제출 서류 안내' },
  ];
}
