import { Component } from '@angular/core';
import { TextInput } from '@unofficial-krds/angular/text-input';

@Component({
  selector: 'app-example',
  imports: [TextInput],
  template: `
    <krds-text-input
      label="휴대전화 번호"
      name="phone"
      type="tel"
      defaultValue="010-1234"
      [invalid]="true"
      errorId="phone-error"
    />
    <p id="phone-error">휴대전화 번호 11자리를 입력하세요.</p>
  `,
})
export class Example {}
