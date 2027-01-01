import { html } from 'lit';
import { Example } from './Example';

export class BackButtonExample extends Example {
  static override properties = { screen: { state: true } };
  declare screen: string;

  constructor() {
    super();
    this.screen = '신청 상세';
  }

  override render() {
    return html`
      <krds-back-button
        label="뒤로가기"
        .canGoBack=${true}
        @back-request=${() => {
          this.screen = '신청 안내';
        }}
      ></krds-back-button>
      <p role="status">현재 화면: ${this.screen}</p>
    `;
  }
}
