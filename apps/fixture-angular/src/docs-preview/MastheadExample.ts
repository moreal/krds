import { Component } from '@angular/core';
import { PageFrame } from '@unofficial-krds/angular/page-frame';

@Component({
  selector: 'docs-masthead-example',
  standalone: true,
  imports: [PageFrame],
  template: ` <p role="note">
      공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
      아닙니다.
    </p>
    <krds-page-frame [page]="page">
      <h2>독립 로컬 예제</h2>
    </krds-page-frame>`,
})
export class MastheadExample {
  readonly page: PageFrame['page'] = {
    governmentService: true,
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
