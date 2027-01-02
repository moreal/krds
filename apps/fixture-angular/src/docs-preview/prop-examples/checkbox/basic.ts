import { Component } from '@angular/core';
import { Checkbox } from '@unofficial-krds/angular/checkbox';

@Component({
  selector: 'app-example',
  imports: [Checkbox],
  template: `
    <krds-checkbox
      label="개인정보 수집에 동의합니다"
      name="privacy"
      [required]="true"
    />
  `,
})
export class Example {}
