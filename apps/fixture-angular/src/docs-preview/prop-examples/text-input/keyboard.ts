import { Component } from '@angular/core';
import { TextInput } from '@unofficial-krds/angular/text-input';

@Component({
  selector: 'app-example',
  imports: [TextInput],
  template: `
    <krds-text-input
      label="인증번호"
      name="code"
      type="text"
      inputMode="numeric"
      autocomplete="one-time-code"
    />
  `,
})
export class Example {}
