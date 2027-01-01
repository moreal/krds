import { html } from 'lit';
import { Example } from './Example';

export class CalendarExample extends Example {
  static override properties = { date: { state: true } };
  declare date: string | null;

  constructor() {
    super();
    this.date = null;
  }

  override render() {
    return html`
      <krds-calendar
        label="방문 날짜"
        .referenceDate=${'2024-02-15'}
        .value=${this.date}
        @value-change=${(event: CustomEvent<{ value: string | null }>) => {
          this.date = event.detail.value;
        }}
      ></krds-calendar>
      <p role="status">선택한 날짜: ${this.date ?? '없음'}</p>
    `;
  }
}
