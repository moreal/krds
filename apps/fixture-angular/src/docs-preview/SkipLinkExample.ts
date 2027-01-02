import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Header } from '@unofficial-krds/angular/header';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-skip-link-example',
  standalone: true,
  imports: [Button, Header, SkipLink],
  template: ` <krds-skip-link [links]="skipLinks" />
    <krds-header
      [home]="home"
      [utilityItems]="utilities"
      [mainNavigation]="navigation"
    />
    <main id="main-content" tabindex="-1">
      <h2>신청 본문</h2>
      <button krdsButton variant="secondary" size="small">신청서 작성</button>
    </main>`,
})
export class SkipLinkExample {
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
  readonly utilities = [];
  readonly navigation = [];
}
