import { Component, signal } from '@angular/core';
import { TextInput } from '@unofficial-krds/angular/text-input';
import { FormExample } from './FormExample';

@Component({
  selector: 'docs-text-input-example',
  standalone: true,
  imports: [TextInput, FormExample],
  template: ` <docs-form-example>
      <krds-text-input
        label="신청인 이름"
        name="applicant"
        autocomplete="name"
        status="error"
        errorId="name-error"
        [iconAction]="help"
      />
      <p id="name-error">신청인 이름을 입력하세요.</p>
    </docs-form-example>
    <p role="status">{{ note() }}</p>`,
})
export class TextInputExample {
  readonly note = signal('');
  readonly help = {
    label: '이름 입력 안내',
    onAction: () => this.note.set('이름 입력 안내를 열었습니다.'),
  };
}
