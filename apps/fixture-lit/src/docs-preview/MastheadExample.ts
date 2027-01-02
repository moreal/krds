import { html } from 'lit';
import { Example } from './Example';

export class MastheadExample extends Example {
  override render() {
    return html`
      <p role="note">
        공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
        아닙니다.
      </p>
      <krds-skip-link
        .links=${[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
      ></krds-skip-link>
      <krds-masthead government-service></krds-masthead>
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
    `;
  }
}
