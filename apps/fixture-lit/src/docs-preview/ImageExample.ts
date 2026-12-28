import { html } from 'lit';
import { Example } from './Example';

export class ImageExample extends Example {
  override render() {
    return html`
      <div class="preview-stack">
        <krds-image
          src="/krds/previews/lit/local-assets/example-landscape.svg"
          alt="산과 강이 있는 독립 예제 그림"
          width="640"
          height="360"
          loading="eager"
        ></krds-image>
        <krds-image
          src="/krds/previews/lit/local-assets/intentional-missing-image.svg"
          alt="불러올 수 없는 예제 그림"
          width="640"
          height="360"
          loading="eager"
        ></krds-image>
      </div>
    `;
  }
}
