import { Component } from '@angular/core';
import { NativeSelect } from '@unofficial-krds/angular/native-select';

@Component({
  selector: 'app-example',
  imports: [NativeSelect],
  template: `
    <krds-native-select
      id="region"
      label="지역"
      name="region"
      [required]="true"
      [options]="[
        { value: '', label: '지역을 고르세요' },
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
        { value: 'jeju', label: '제주' },
      ]"
    />
  `,
})
export class Example {}
