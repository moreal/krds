import { html } from 'lit';
import { Example } from './Example';

export class ResizeExample extends Example {
  static override properties = { value: { state: true } };
  declare value: string;

  constructor() {
    super();
    this.value = '100';
  }

  override render() {
    return html`
      <krds-resize
        .value=${this.value}
        @value-change=${(event: CustomEvent<{ value: string }>) => {
          this.value = event.detail.value;
        }}
      ></krds-resize>
      <section style="font-size: ${this.value}%">
        확대된 예제 내용과
        <krds-button variant="secondary" size="small">작업</krds-button>
      </section>
    `;
  }
}
