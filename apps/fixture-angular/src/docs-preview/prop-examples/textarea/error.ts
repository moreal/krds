import { Component } from '@angular/core';
import { Textarea } from '@unofficial-krds/angular/textarea';

@Component({
  selector: 'app-example',
  imports: [Textarea],
  template: `
    <krds-textarea
      label="신청 사유"
      name="reason"
      [rows]="2"
      [invalid]="true"
      errorId="reason-error"
    />
    <p id="reason-error">신청 사유를 10자 이상 적으세요.</p>
  `,
})
export class Example {}
