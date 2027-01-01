import { Component } from '@angular/core';
import { Image } from '@unofficial-krds/angular/image';

@Component({
  selector: 'docs-image-example',
  standalone: true,
  imports: [Image],
  template: ` <div class="preview-stack">
    <krds-image
      src="/krds/previews/angular/local-assets/example-landscape.svg"
      alt="산과 강이 있는 독립 예제 그림"
      [width]="640"
      [height]="360"
      loading="eager"
    />
    <krds-image
      src="/krds/previews/angular/local-assets/intentional-missing-image.svg"
      alt="불러올 수 없는 예제 그림"
      [width]="640"
      [height]="360"
      loading="eager"
    />
  </div>`,
})
export class ImageExample {}
