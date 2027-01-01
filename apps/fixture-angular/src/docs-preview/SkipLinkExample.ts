import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-skip-link-example',
  standalone: true,
  imports: [Button, SkipLink],
  template: ` <krds-skip-link [links]="links" />
    <p>본문 앞의 예제 안내</p>
    <section id="main-content" tabindex="-1">
      <h2>신청 본문</h2>
      <button krdsButton variant="secondary" size="small">신청서 작성</button>
    </section>`,
})
export class SkipLinkExample {
  readonly links = [
    { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
  ];
}
