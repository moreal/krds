import { html } from 'lit';
import { Example } from './Example';

export class SecondaryButtonExample extends Example {
  static override properties = { count: { state: true } };
  declare count: number;

  constructor() {
    super();
    this.count = 0;
  }

  override render() {
    return html`
      <krds-button
        variant="secondary"
        @click=${() => {
          this.count += 1;
        }}
        >관심 목록에 담기</krds-button
      >
      <p role="status">관심 목록 ${this.count}건</p>
    `;
  }
}
