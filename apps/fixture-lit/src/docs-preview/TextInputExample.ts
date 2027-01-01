import { html } from 'lit';
import { Example } from './Example';
import './FormExample';

export class TextInputExample extends Example {
  static override properties = { note: { state: true } };
  declare note: string;

  constructor() {
    super();
    this.note = '';
  }

  override render() {
    return html`
      <docs-form-example
        .control=${html`
          <krds-text-input
            label="신청인 이름"
            name="applicant"
            autocomplete="name"
            status="error"
            error-id="name-error"
            .iconAction=${{
              label: '이름 입력 안내',
              onAction: () => {
                this.note = '이름 입력 안내를 열었습니다.';
              },
            }}
          ></krds-text-input>
          <p id="name-error">신청인 이름을 입력하세요.</p>
        `}
      ></docs-form-example>
      <p role="status">${this.note}</p>
    `;
  }
}
