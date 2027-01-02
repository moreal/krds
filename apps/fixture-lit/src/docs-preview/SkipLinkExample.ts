import { html } from 'lit';
import { pageFrame } from '@unofficial-krds/lit/page-frame';
import { Example } from './Example';

export class SkipLinkExample extends Example {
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
      },
      html`
        <h2>신청 본문</h2>
        <krds-button variant="secondary" size="small">신청서 작성</krds-button>
      `,
    );
  }
}
