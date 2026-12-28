import { Component } from '@angular/core';
import { Textarea } from '@unofficial-krds/angular/textarea';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-textarea-example',
  standalone: true,
  imports: [Textarea, FormExample],
  template: `
    <docs-form-example>
      <krds-textarea label="신청 사유" name="reason" [rows]="5" />
    </docs-form-example>`,
})
export class TextareaExample {}
