import { html } from 'lit';
import { Example } from './Example';

export class ButtonExample extends Example {
  static override properties = { count: { state: true } };
  declare count: number;

  constructor() {
    super();
    this.count = 0;
  }

  override render() {
    return html`
      <krds-button
        @click=${() => {
          this.count += 1;
        }}
        >신청하기</krds-button
      >
      <p role="status">
        ${this.count === 0 ? '아직 신청하지 않았습니다.' : `신청이 ${this.count}회 완료되었습니다.`}
      </p>
    `;
  }
}
