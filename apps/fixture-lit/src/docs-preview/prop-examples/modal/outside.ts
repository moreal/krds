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
      <krds-button @click=${() => { this.open = true; }}>처리 기간 보기</krds-button>
      <krds-modal
        .title=${'처리 기간'}
        .closeOnOutsideClick=${true}
        .open=${this.open}
        @open-change=${(event: CustomEvent<{ open: boolean }>) => { this.open = event.detail.open; }}
      >
        <p>접수한 날부터 7일 안에 처리합니다.</p>
      </krds-modal>
    `;
  }
}
customElements.define('modal-outside-example', ModalExample);

export const example = () => html`<modal-outside-example></modal-outside-example>`;
