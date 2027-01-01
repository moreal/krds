import { html } from 'lit';
import { Example } from './Example';

export class FooterExample extends Example {
  override render() {
    return html`
      <krds-footer
        .serviceLogo=${{ src: '/krds/previews/lit/local-assets/specimen-logo.svg', alt: '예제 서비스' }}
        .contacts=${[{ label: '예제 문의', text: '로컬 예제 연락처' }]}
        .utilityLinks=${[{ id: 'policy', label: '이용약관', href: '#local-policy' }]}
        .privacyPolicy=${{ label: '개인정보처리방침', href: '#local-privacy' }}
        .policyLinks=${[{ id: 'policy', label: '이용약관', href: '#local-policy' }]}
        .copyrightText=${'Independent local specimen'}
        .institution=${{
          institutionName: '독립 예제 운영기관',
          logo: {
            src: '/krds/previews/lit/local-assets/specimen-logo.svg',
            alt: '독립 예제 운영기관',
          },
          relationshipText: '독립 운영기관이 운영하는 예제 서비스입니다.',
        }}
      ></krds-footer>
    `;
  }
}
