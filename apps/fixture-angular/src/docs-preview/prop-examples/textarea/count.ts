import { Component } from '@angular/core';
import { Textarea } from '@unofficial-krds/angular/textarea';

@Component({
  selector: 'app-example',
  imports: [Textarea],
  template: `
    <krds-textarea
      label="신청 사유"
      name="reason"
      defaultValue="이사한 곳의 주소를 바꾸려고 합니다."
      [maxLength]="200"
    />
  `,
})
export class Example {}
