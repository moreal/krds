import { html } from 'lit';
import { Example } from './Example';

export class SpinnerExample extends Example {
  static override properties = { done: { state: true } };
  declare done: boolean;

  constructor() {
    super();
    this.done = false;
  }

  override render() {
    return html`
      <div class="preview-stack">
        <krds-spinner
          .pending=${!this.done}
          .value=${this.done ? 100 : 40}
          label="신청 내역 불러오는 중"
          .completionMessage=${'신청 내역을 불러왔습니다.'}
        ></krds-spinner>
        <krds-button
          variant="secondary"
          size="small"
          .disabled=${this.done}
          @click=${() => {
            this.done = true;
          }}
          >작업 완료</krds-button
        >
      </div>
    `;
  }
}
