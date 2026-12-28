import { html } from 'lit';
import { Example } from './Example';

export class CarouselExample extends Example {
  static override properties = { requests: { state: true } };
  declare requests: number;

  constructor() {
    super();
    this.requests = 0;
  }

  override render() {
    return html`
      <krds-carousel
        autoplay
        .intervalMs=${6000}
        .items=${[
          { id: 'a', label: '신청 안내', content: '첫 번째 신청 안내' },
          { id: 'b', label: '서류 안내', content: '두 번째 서류 안내' },
          { id: 'c', label: '문의 안내', content: '세 번째 문의 안내' },
        ]}
        @playing-change=${() => { this.requests += 1; }}
      ></krds-carousel>
      <p role="status">자동 재생 요청 ${this.requests}회</p>
    `;
  }
}
