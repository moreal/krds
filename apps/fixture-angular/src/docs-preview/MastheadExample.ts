import { Component } from '@angular/core';
import { Header } from '@unofficial-krds/angular/header';
import { Masthead } from '@unofficial-krds/angular/masthead';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-masthead-example',
  standalone: true,
  imports: [Header, Masthead, SkipLink],
  template: ` <p role="note">
      공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
      아닙니다.
    </p>
    <krds-skip-link [links]="skipLinks" />
    <krds-masthead [governmentService]="true" />
    <krds-header
      [home]="home"
      [utilityItems]="utilities"
      [mainNavigation]="navigation"
    />
    <main id="main-content" tabindex="-1">
      <h2>독립 로컬 예제</h2>
    </main>`,
})
export class MastheadExample {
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
