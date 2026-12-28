import { Component } from '@angular/core';
import { Switch } from '@unofficial-krds/angular/switch';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-switch-example',
  standalone: true,
  imports: [Switch, FormExample],
  template: `
    <docs-form-example>
      <krds-switch label="예제 알림 받기" name="notification" />
    </docs-form-example>`,
})
export class SwitchExample {}
