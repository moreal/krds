import { Component } from '@angular/core';
import { Checkbox } from '@unofficial-krds/angular/checkbox';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-checkbox-example',
  standalone: true,
  imports: [Checkbox, FormExample],
  template: `
    <docs-form-example>
      <krds-checkbox label="이용약관 동의" name="consent" value="agreed" />
    </docs-form-example>`,
})
export class CheckboxExample {}
