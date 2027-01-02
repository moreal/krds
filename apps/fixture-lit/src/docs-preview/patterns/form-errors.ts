import { html, LitElement, nothing } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

const deliveryOptions = [
  { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
  { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
];

class FormErrors extends LitElement {
  static override properties = {
    name: { state: true },
    delivery: { state: true },
    checked: { state: true },
    saved: { state: true },
  };
  declare name: string;
  declare delivery: string | null;
  declare checked: boolean;
  declare saved: boolean;

  constructor() {
    super();
    this.name = '';
    this.delivery = null;
    this.checked = false;
    this.saved = false;
  }

  protected override createRenderRoot() {
    return this;
  }

  private submit(event: SubmitEvent) {
    event.preventDefault();
    const firstMissing = !this.name.trim() ? 'applicant' : !this.delivery ? 'delivery' : undefined;
    this.checked = true;
    this.saved = !firstMissing;
    if (firstMissing) this.querySelector(`#${firstMissing}`)?.shadowRoot?.querySelector('input')?.focus();
  }

  override render() {
    const nameMissing = this.checked && !this.name.trim();
    const deliveryMissing = this.checked && !this.delivery;
    return html`
      <form novalidate @submit=${this.submit} style="display: grid; gap: var(--krds-gap-7)">
        <div>
          <krds-text-input
            id="applicant"
            label="신청인 이름"
            name="applicant"
            required
            .value=${this.name}
            @value-change=${(event: CustomEvent<{ value: string }>) => { this.name = event.detail.value; }}
            .invalid=${nameMissing}
            .error=${nameMissing ? '신청인 이름을 입력하세요.' : ''}
          ></krds-text-input>
        </div>
        <div>
          <krds-radio-group
            id="delivery"
            label="받는 방법"
            name="delivery"
            required
            .options=${deliveryOptions}
            .value=${this.delivery}
            @value-change=${(event: CustomEvent<{ value: string }>) => { this.delivery = event.detail.value; }}
            .invalid=${deliveryMissing}
            error-id="delivery-error"
          ></krds-radio-group>
          ${deliveryMissing ? html`<p id="delivery-error" style="color: var(--krds-light-color-text-danger)">받는 방법을 고르세요.</p>` : nothing}
        </div>
        <div><krds-button type="submit">신청하기</krds-button></div>
        <p role="status">${this.saved ? '신청을 접수했습니다.' : ''}</p>
      </form>
    `;
  }
}
customElements.define('app-form-errors', FormErrors);

export const example = () => html`<app-form-errors></app-form-errors>`;
