import { Component } from '@angular/core';
import { Checkbox } from '@unofficial-krds/angular/checkbox';

@Component({
  selector: 'app-example',
  imports: [Checkbox],
  template: `
    <krds-checkbox
      label="약관 전체 동의"
      name="all"
      [indeterminate]="true"
    />
  `,
})
export class Example {}
