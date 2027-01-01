import { html } from 'lit';
import { Example } from './Example';

export class SkipLinkExample extends Example {
  override render() {
    return html`
      <krds-skip-link
        .links=${[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
      ></krds-skip-link>
      <p>본문 앞의 예제 안내</p>
      <section id="main-content" tabindex="-1">
        <h2>신청 본문</h2>
        <krds-button variant="secondary" size="small">신청서 작성</krds-button>
      </section>
    `;
  }
}
