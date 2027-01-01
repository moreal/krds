import { Component } from '@angular/core';
import { QuantityToggle } from '@unofficial-krds/angular/quantity-toggle';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-quantity-toggle-example',
  standalone: true,
  imports: [QuantityToggle, FormExample],
  template: ` <docs-form-example>
    <krds-quantity-toggle
      label="신청 수량"
      name="quantity"
      unit="개"
      [min]="0"
      [max]="10"
      [step]="1"
      [defaultValue]="2"
    />
  </docs-form-example>`,
})
export class QuantityToggleExample {}
