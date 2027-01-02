import { Component } from '@angular/core';
import { PageFrame } from '@unofficial-krds/angular/page-frame';

@Component({
  selector: 'docs-header-example',
  standalone: true,
  imports: [PageFrame],
  template: ` <krds-page-frame [page]="page">
      <h1>예제 신청 서비스</h1>
      <p>지역별 신청 정보를 확인하세요.</p>
    </krds-page-frame>`,
})
export class HeaderExample {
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
      utilityItems: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
      mainNavigation: [
        { id: 'home', label: '홈', href: '#local-home' },
        {
          id: 'apply',
          label: '신청',
          children: [
            { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
            { id: 'history', label: '신청 내역', href: '#local-history' },
          ],
        },
        { id: 'support', label: '지원', href: '#local-support' },
      ],
    },
  };
}
