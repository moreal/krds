import { Component } from '@angular/core';
import { TextInput } from '@unofficial-krds/angular/text-input';

@Component({
  selector: 'app-example',
  imports: [TextInput],
  template: `
    <krds-text-input
      label="신청인 이름"
      name="applicant"
      defaultValue="홍길동"
      [readOnly]="true"
    />
  `,
})
export class Example {}
