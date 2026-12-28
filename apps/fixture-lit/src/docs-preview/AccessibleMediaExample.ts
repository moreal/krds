import { html } from 'lit';
import { Example } from './Example';

export class AccessibleMediaExample extends Example {
  override render() {
    return html`
      <krds-accessible-media
        title="로컬 예제 미디어"
        .media=${{ kind: 'audio', src: '/krds/previews/lit/local-assets/specimen-audio.wav', type: 'audio/wav' }}
        .transcript=${{ content: '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.' }}
      ></krds-accessible-media>
    `;
  }
}
