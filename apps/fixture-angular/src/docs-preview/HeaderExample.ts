import { Component } from '@angular/core';
import { Header } from '@unofficial-krds/angular/header';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-header-example',
  standalone: true,
  imports: [Header, SkipLink],
  template: ` <krds-skip-link [links]="skipLinks" />
    <krds-header
      [home]="home"
      [utilityItems]="utilities"
      [mainNavigation]="navigation"
    />
    <section id="main-content" tabindex="-1" style="min-height: 400px">
      <h1>예제 신청 서비스</h1>
      <p>지역별 신청 정보를 확인하세요.</p>
    </section>`,
})
export class HeaderExample {
  readonly skipLinks = [
    { id: 'main', label: '본문 바로가기', targetId: 'main-content' },
  ];
  readonly home = {
    href: '#local-home',
    label: '예제 서비스 홈',
    logo: {
      src: '/krds/previews/angular/local-assets/specimen-logo.svg',
      alt: '예제 서비스 홈',
    },
  };
  readonly utilities = [
    { id: 'policy', label: '이용약관', href: '#local-policy' },
  ];
  readonly navigation = [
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
  ];
}
