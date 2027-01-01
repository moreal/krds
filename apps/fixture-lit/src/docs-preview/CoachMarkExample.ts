import { html } from 'lit';
import { Example } from './Example';

export class CoachMarkExample extends Example {
  static override properties = { open: { state: true } };
  declare open: boolean;

  constructor() {
    super();
    this.open = false;
  }

  override render() {
    return html`
      <div class="preview-stack">
        <krds-button
          id="example-tour-start"
          variant="secondary"
          size="small"
          @click=${() => {
            this.open = true;
          }}
          >따라하기 시작</krds-button
        >
        <label for="example-target">신청인 이름</label>
        <input id="example-target" />
        <div id="example-target-after"></div>
      </div>
      <krds-coach-mark
        .steps=${[{ id: 'name', targetId: 'example-target', title: '이름 입력', instruction: '신청인 이름을 입력하세요.' }]}
        .boundaries=${[{ targetId: 'example-target', insertionBoundaryId: 'example-target-after' }]}
        .open=${this.open}
        start-action-id="example-tour-start"
        @open-change=${(event: CustomEvent<{ open: boolean }>) => {
          this.open = event.detail.open;
        }}
      ></krds-coach-mark>
    `;
  }
}
