import { Component } from '@angular/core';
import { RadioGroup } from '@unofficial-krds/angular/radio-group';

@Component({
  selector: 'app-example',
  imports: [RadioGroup],
  template: `
    <krds-radio-group
      label="방문 시간"
      name="time"
      defaultValue="am"
      appearance="chip"
      [options]="[
        { value: 'am', label: '오전' },
        { value: 'pm', label: '오후' },
      ]"
    />
  `,
})
export class Example {}
