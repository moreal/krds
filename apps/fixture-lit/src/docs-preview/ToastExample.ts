import { html } from 'lit';
import type { Toast } from '@unofficial-krds/lit';
import { Example } from './Example';

export class ToastExample extends Example {
  static override properties = {
    message: { state: true },
    saved: { state: true },
  };
  declare message: Toast['message'];
  declare saved: boolean;

  constructor() {
    super();
    this.message = null;
    this.saved = false;
  }

  private save() {
    this.saved = true;
    this.message = {
      id: 'saved',
      text: '신청이 저장되었습니다.',
      tone: 'information',
      persistentResultId: 'example-saved-result',
    };
  }

  override render() {
    return html`
      <krds-button variant="secondary" size="small" @click=${this.save}
        >신청 저장</krds-button
      >
      <p id="example-saved-result">
        ${this.saved ? '신청이 저장되었습니다.' : '저장 전입니다.'}
      </p>
      <krds-toast
        .message=${this.message}
        @dismiss=${() => {
          this.message = null;
        }}
      ></krds-toast>
    `;
  }
}
