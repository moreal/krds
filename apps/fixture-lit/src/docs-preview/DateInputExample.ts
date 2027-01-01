import { html } from 'lit';
import { Example } from './Example';

export class DateInputExample extends Example {
  static override properties = { date: { state: true } };
  declare date: string | null;

  constructor() {
    super();
    this.date = null;
  }

  override render() {
    return html`
      <krds-date-input
        label="방문일"
        name="visit"
        .referenceDate=${'2024-02-15'}
        .value=${this.date}
        @value-change=${(event: CustomEvent<{ value: string | null }>) => {
          this.date = event.detail.value;
        }}
      ></krds-date-input>
      <p role="status">입력한 날짜: ${this.date ?? '없음'}</p>
    `;
  }
}
