import { LitElement, html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

class ModalExample extends LitElement {
  static override properties = { open: { state: true } };
  declare open: boolean;

  constructor() {
    super();
    this.open = false;
  }

  override render() {
    return html`
      <krds-button @click=${() => { this.open = true; }}>신청 취소</krds-button>
      <krds-modal
        .title=${'신청을 취소할까요?'}
        .open=${this.open}
        @open-change=${(event: CustomEvent<{ open: boolean }>) => { this.open = event.detail.open; }}
      >
        <p>취소하면 작성한 내용이 사라집니다.</p>
        <krds-button slot="actions" @click=${() => { this.open = false; }}>취소하기</krds-button>
      </krds-modal>
    `;
  }
}
customElements.define('modal-actions-example', ModalExample);

export const example = () => html`<modal-actions-example></modal-actions-example>`;
