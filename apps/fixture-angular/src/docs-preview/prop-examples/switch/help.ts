import { Component } from '@angular/core';
import { Switch } from '@unofficial-krds/angular/switch';

@Component({
  selector: 'app-example',
  imports: [Switch],
  template: `
    <krds-switch
      label="문자로 알림 받기"
      name="sms"
      helpId="sms-help"
    />
    <p id="sms-help">심사 결과가 나오면 문자를 보냅니다.</p>
  `,
})
export class Example {}
