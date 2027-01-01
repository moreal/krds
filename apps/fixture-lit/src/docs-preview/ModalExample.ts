import { html } from 'lit';
import { Example } from './Example';

export class ModalExample extends Example {
  static override properties = { open: { state: true } };
  declare open: boolean;

  constructor() {
    super();
    this.open = false;
  }

  override render() {
    return html`
      <krds-button
        id="modal-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded=${this.open}
        @click=${() => {
          this.open = true;
        }}
        >열기</krds-button
      >
      <krds-modal
        title="확인"
        return-focus-id="modal-opener"
        .open=${this.open}
        @open-change=${(event: CustomEvent<{ open: boolean }>) => {
          this.open = event.detail.open;
        }}
      >
        <p>변경 내용을 확인하세요.</p>
      </krds-modal>
    `;
  }
}
