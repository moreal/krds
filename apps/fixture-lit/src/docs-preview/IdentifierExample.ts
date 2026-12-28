import { html } from 'lit';
import { Example } from './Example';

export class IdentifierExample extends Example {
  override render() {
    return html`
      <footer aria-label="예제 기관 정보">
        <p>로컬 예제 서비스 문의 안내</p>
        <krds-identifier
          .institutionName=${'독립 예제 운영기관'}
          .logo=${{ src: '/krds/previews/lit/local-assets/specimen-logo.svg', alt: '독립 예제 운영기관' }}
          .relationshipText=${'독립 예제 운영기관이 운영하는 예제 서비스입니다.'}
        ></krds-identifier>
      </footer>
    `;
  }
}
