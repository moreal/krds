import { Component } from '@angular/core';
import { NativeSelect } from '@unofficial-krds/angular/native-select';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-native-select-example',
  standalone: true,
  imports: [NativeSelect, FormExample],
  template: ` <docs-form-example>
    <krds-native-select
      id="region"
      label="지역"
      name="region"
      [options]="options"
      defaultValue="seoul"
    />
  </docs-form-example>`,
})
export class NativeSelectExample {
  readonly options = [
    { value: 'seoul', label: '서울' },
    { value: 'busan', label: '부산' },
  ];
}
