import { html } from 'lit';
import { Example } from './Example';

export class FaviconExample extends Example {
  override render() {
    return html`
      <krds-favicon
        .light=${{ href: '/krds/previews/lit/local-assets/specimen-icon-light.svg', type: 'image/svg+xml', sizes: 'any' }}
        .dark=${{ href: '/krds/previews/lit/local-assets/specimen-icon-dark.svg', type: 'image/svg+xml', sizes: 'any' }}
      ></krds-favicon>
      <p>이 예제 문서의 탭 아이콘을 로컬 이미지로 설정했습니다.</p>
      <img
        src="/krds/previews/lit/local-assets/specimen-icon-light.svg"
        width="48"
        height="48"
        alt="로컬 예제 탭 아이콘 미리보기"
      />
    `;
  }
}
