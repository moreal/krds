import { Component } from '@angular/core';
import { Checkbox } from '@unofficial-krds/angular/checkbox';

@Component({
  selector: 'app-example',
  imports: [Checkbox],
  template: `
    <krds-checkbox
      label="개인정보 수집에 동의합니다"
      name="privacy"
      [invalid]="true"
      errorId="privacy-error"
    />
    <p id="privacy-error">신청하려면 동의해야 합니다.</p>
  `,
})
export class Example {}
