import { Component } from '@angular/core';
import { Footer } from '@unofficial-krds/angular/footer';
import { Header } from '@unofficial-krds/angular/header';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-footer-example',
  standalone: true,
  imports: [Footer, Header, SkipLink],
  template: ` <krds-skip-link [links]="skipLinks" />
    <krds-header
      [home]="home"
      [utilityItems]="utilities"
      [mainNavigation]="navigation"
    />
    <main id="main-content" tabindex="-1">
      <h2>독립 로컬 예제</h2>
    </main>
    <krds-footer
      [serviceLogo]="serviceLogo"
      [contacts]="contacts"
      [utilityLinks]="links"
      [privacyPolicy]="privacy"
      [policyLinks]="links"
      copyrightText="Independent local specimen"
    />`,
})
export class FooterExample {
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
  readonly serviceLogo = {
    src: '/krds/previews/angular/local-assets/specimen-logo.svg',
    alt: '예제 서비스',
  };
  readonly contacts = [{ label: '예제 문의', text: '로컬 예제 연락처' }];
  readonly links = [{ id: 'policy', label: '이용약관', href: '#local-policy' }];
  readonly privacy = { label: '개인정보처리방침', href: '#local-privacy' };
}
