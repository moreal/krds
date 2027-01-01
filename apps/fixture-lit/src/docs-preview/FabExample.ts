import { html } from 'lit';
import { Example } from './Example';

export class FabExample extends Example {
  static override properties = { count: { state: true } };
  declare count: number;

  constructor() {
    super();
    this.count = 0;
  }

  override render() {
    return html`
      <krds-fab
        label="새 신청"
        icon="plus"
        @action=${() => {
          this.count += 1;
        }}
      ></krds-fab>
      <p role="status">새 신청 ${this.count}건</p>
    `;
  }
}
