import { Component } from '@angular/core';
import { RadioGroup } from '@unofficial-krds/angular/radio-group';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-radio-group-example',
  standalone: true,
  imports: [RadioGroup, FormExample],
  template: `
    <docs-form-example>
      <krds-radio-group label="거주 지역" name="region" [options]="options" />
    </docs-form-example>`,
})
export class RadioGroupExample {
  readonly options = [
    { value: 'seoul', label: '서울' },
    { value: 'busan', label: '부산' },
    { value: 'jeju', label: '제주', disabled: true },
  ];
}
