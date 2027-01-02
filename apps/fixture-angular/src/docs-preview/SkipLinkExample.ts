import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { PageFrame } from '@unofficial-krds/angular/page-frame';

@Component({
  selector: 'docs-skip-link-example',
  standalone: true,
  imports: [Button, PageFrame],
  template: ` <krds-page-frame [page]="page">
      <h2>신청 본문</h2>
      <button krdsButton variant="secondary" size="small">신청서 작성</button>
    </krds-page-frame>`,
})
export class SkipLinkExample {
  readonly page: PageFrame['page'] = {
    governmentService: false,
    header: {
      home: {
        href: '#local-home',
        label: '예제 서비스 홈',
        logo: {
          src: '/krds/previews/angular/local-assets/specimen-logo.svg',
          alt: '예제 서비스 홈',
        },
      },
      utilityItems: [],
      mainNavigation: [],
    },
  };
}
