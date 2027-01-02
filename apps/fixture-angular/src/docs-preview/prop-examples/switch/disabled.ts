import { Component } from '@angular/core';
import { Switch } from '@unofficial-krds/angular/switch';

@Component({
  selector: 'app-example',
  imports: [Switch],
  template: `
    <krds-switch
      label="문자로 알림 받기"
      name="sms"
      [defaultChecked]="true"
      [disabled]="true"
    />
  `,
})
export class Example {}
