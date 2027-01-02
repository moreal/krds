import { html, LitElement, nothing } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

class Consent extends LitElement {
  static override properties = {
    required: { state: true },
    optional: { state: true },
    missing: { state: true },
    open: { state: true },
    done: { state: true },
  };
  declare required: boolean;
  declare optional: boolean;
  declare missing: boolean;
  declare open: boolean;
  declare done: boolean;

  constructor() {
    super();
    this.required = false;
    this.optional = false;
    this.missing = false;
    this.open = false;
    this.done = false;
  }

  protected override createRenderRoot() {
    return this;
  }

  private review() {
    this.missing = !this.required;
    this.open = this.required;
    if (!this.required) this.querySelector('#required-consent')?.shadowRoot?.querySelector('input')?.focus();
  }

  private close(done: boolean) {
    this.open = false;
    this.done ||= done;
  }

  override render() {
    return html`
      <div style="display: grid; gap: var(--krds-gap-7)">
        <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
        <div>
          <krds-checkbox
            id="required-consent"
            label="(필수) 개인정보 수집에 동의합니다"
            required
            .checked=${this.required}
            @checked-change=${(event: CustomEvent<{ checked: boolean }>) => {
              this.required = event.detail.checked;
              this.missing = false;
            }}
            .invalid=${this.missing}
            error-id="required-consent-error"
          ></krds-checkbox>
          ${this.missing ? html`<p id="required-consent-error" style="color: var(--krds-light-color-text-danger)">신청하려면 필수 안내에 동의해야 합니다.</p>` : nothing}
        </div>
        <krds-checkbox
          label="(선택) 소식을 문자로 받습니다"
          .checked=${this.optional}
          @checked-change=${(event: CustomEvent<{ checked: boolean }>) => { this.optional = event.detail.checked; }}
        ></krds-checkbox>
        <div><krds-button @click=${this.review}>신청하기</krds-button></div>
        <p role="status">${this.done ? '신청을 접수했습니다.' : ''}</p>
        <krds-modal title="이대로 신청할까요?" .open=${this.open} @open-change=${() => this.close(false)}>
          <p>문자 소식: ${this.optional ? '받음' : '받지 않음'}</p>
          <krds-button slot="actions" variant="tertiary" @click=${() => this.close(false)}>돌아가기</krds-button>
          <krds-button slot="actions" @click=${() => this.close(true)}>신청</krds-button>
        </krds-modal>
      </div>
    `;
  }
}
customElements.define('app-consent', Consent);

export const example = () => html`<app-consent></app-consent>`;
