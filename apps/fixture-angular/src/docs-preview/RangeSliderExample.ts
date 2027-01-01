import { Component } from '@angular/core';
import { RangeSlider } from '@unofficial-krds/angular/range-slider';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-range-slider-example',
  standalone: true,
  imports: [RangeSlider, FormExample],
  template: ` <docs-form-example>
    <krds-range-slider
      label="예제 비율"
      name="ratio"
      [min]="0"
      [max]="100"
      [step]="10"
      [defaultValue]="50"
    />
  </docs-form-example>`,
})
export class RangeSliderExample {}
