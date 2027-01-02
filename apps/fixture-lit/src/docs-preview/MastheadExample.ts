import { html } from 'lit';
import { pageFrame } from '@unofficial-krds/lit/page-frame';
import { Example } from './Example';

export class MastheadExample extends Example {
  override render() {
    return html`
      <p role="note">
        공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
        아닙니다.
      </p>
      ${pageFrame(
        {
          governmentService: true,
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
        html`<h2>독립 로컬 예제</h2>`,
      )}
    `;
  }
}
