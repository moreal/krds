import { Component } from '@angular/core';
import { Textarea } from '@unofficial-krds/angular/textarea';

@Component({
  selector: 'app-example',
  imports: [Textarea],
  template: `
    <krds-textarea
      label="신청 사유"
      name="reason"
      [rows]="8"
    />
  `,
})
export class Example {}
