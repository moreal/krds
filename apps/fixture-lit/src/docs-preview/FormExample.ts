import { html, type TemplateResult } from 'lit';
import { Example } from './Example';

export class FormExample extends Example {
  static override properties = {
    control: { attribute: false },
    result: { state: true },
  };
  declare control: TemplateResult;
  declare result: string;

  constructor() {
    super();
    this.result = '';
  }

  private read() {
    this.result = JSON.stringify(
      Object.fromEntries(new FormData(this.querySelector('form')!)),
    );
  }

  override render() {
    return html`
      <form
        @submit=${(event: Event) => event.preventDefault()}
        @reset=${() => {
          this.result = '';
        }}
      >
        ${this.control}
        <output aria-label="입력 결과">${this.result}</output>
        <div class="preview-actions">
          <krds-button variant="secondary" size="small" @click=${this.read}
            >입력 확인</krds-button
          >
          <krds-button type="reset" variant="tertiary" size="small"
            >입력 초기화</krds-button
          >
        </div>
      </form>
    `;
  }
}

customElements.define('docs-form-example', FormExample);
