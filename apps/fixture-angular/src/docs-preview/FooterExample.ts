import { Component } from '@angular/core';
import { PageFrame } from '@unofficial-krds/angular/page-frame';

@Component({
  selector: 'docs-footer-example',
  standalone: true,
  imports: [PageFrame],
  template: ` <krds-page-frame [page]="page">
      <h2>독립 로컬 예제</h2>
    </krds-page-frame>`,
})
export class FooterExample {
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
    footer: {
      serviceLogo: {
        src: '/krds/previews/angular/local-assets/specimen-logo.svg',
        alt: '예제 서비스',
      },
      contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
      utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
      privacyPolicy: { href: '#local-privacy' },
      policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
      copyrightText: 'Independent local specimen',
    },
  };
}
