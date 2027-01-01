import { html } from 'lit';
import { Example } from './Example';

export class FooterExample extends Example {
  override render() {
    return html`
      <krds-skip-link
        .links=${[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
      ></krds-skip-link>
      <krds-header
        .home=${{
          href: '#local-home',
          label: '예제 서비스 홈',
          logo: {
            src: '/krds/previews/lit/local-assets/specimen-logo.svg',
            alt: '예제 서비스 홈',
          },
        }}
        .utilityItems=${[]}
        .mainNavigation=${[]}
      ></krds-header>
      <main id="main-content" tabindex="-1">
        <h2>독립 로컬 예제</h2>
      </main>
      <krds-footer
        .serviceLogo=${{ src: '/krds/previews/lit/local-assets/specimen-logo.svg', alt: '예제 서비스' }}
        .contacts=${[{ label: '예제 문의', text: '로컬 예제 연락처' }]}
        .utilityLinks=${[{ id: 'policy', label: '이용약관', href: '#local-policy' }]}
        .privacyPolicy=${{ label: '개인정보처리방침', href: '#local-privacy' }}
        .policyLinks=${[{ id: 'policy', label: '이용약관', href: '#local-policy' }]}
        .copyrightText=${'Independent local specimen'}
      ></krds-footer>
    `;
  }
}
