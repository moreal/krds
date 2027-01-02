import { html } from 'lit';
import { pageFrame } from '@unofficial-krds/lit/page-frame';
import { Example } from './Example';

export class FooterExample extends Example {
  override render() {
    return pageFrame(
      {
        governmentService: false,
        header: {
          home: {
            href: '#local-home',
            label: '예제 서비스 홈',
            logo: {
              src: '/krds/previews/lit/local-assets/specimen-logo.svg',
              alt: '예제 서비스 홈',
            },
          },
          utilityItems: [],
          mainNavigation: [],
        },
        footer: {
          serviceLogo: {
            src: '/krds/previews/lit/local-assets/specimen-logo.svg',
            alt: '예제 서비스',
          },
          contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
          utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
          privacyPolicy: { href: '#local-privacy' },
          policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
          copyrightText: 'Independent local specimen',
        },
      },
      html`<h2>독립 로컬 예제</h2>`,
    );
  }
}
