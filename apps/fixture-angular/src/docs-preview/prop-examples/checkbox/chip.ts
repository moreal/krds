import { Component } from '@angular/core';
import { Checkbox } from '@unofficial-krds/angular/checkbox';

@Component({
  selector: 'app-example',
  imports: [Checkbox],
  template: `
    <krds-checkbox
      label="주말 가능"
      name="weekend"
      [defaultChecked]="true"
      appearance="chip"
    />
  `,
})
export class Example {}
