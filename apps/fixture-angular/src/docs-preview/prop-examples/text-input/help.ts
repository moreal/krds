import { Component } from '@angular/core';
import { TextInput } from '@unofficial-krds/angular/text-input';

@Component({
  selector: 'app-example',
  imports: [TextInput],
  template: `
    <krds-text-input
      label="신청인 이름"
      name="applicant"
      autocomplete="name"
      helpId="name-help"
    />
    <p id="name-help">주민등록증에 적힌 이름을 입력하세요.</p>
  `,
})
export class Example {}
