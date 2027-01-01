import { html } from 'lit';
import type { Snackbar } from '@unofficial-krds/lit';
import { Example } from './Example';

const saved: Snackbar['message'] = {
  id: 'saved',
  title: '저장 완료',
  text: '예제 신청을 저장했습니다.',
};

export class SnackbarExample extends Example {
  static override properties = {
    message: { state: true },
    result: { state: true },
  };
  declare message: Snackbar['message'];
  declare result: string;

  constructor() {
    super();
    this.message = saved;
    this.result = '저장된 신청';
  }

  private undo() {
    this.result = '저장을 취소했습니다.';
    this.message = null;
  }

  override render() {
    return html`
      <krds-button
        id="snack-origin"
        variant="secondary"
        size="small"
        @click=${() => {
          this.message = saved;
        }}
        >신청 저장</krds-button
      >
      <p role="status">${this.result}</p>
      <krds-snackbar
        .message=${this.message}
        .action=${{ kind: 'button', id: 'undo', label: '실행 취소' }}
        .durationMs=${null}
        .fallbackFocusId=${'snack-origin'}
        @action=${this.undo}
        @dismiss=${() => {
          this.message = null;
        }}
      ></krds-snackbar>
    `;
  }
}
