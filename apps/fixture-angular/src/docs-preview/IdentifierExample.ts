import { Component } from '@angular/core';
import { Footer } from '@unofficial-krds/angular/footer';
import { Header } from '@unofficial-krds/angular/header';
import { Masthead } from '@unofficial-krds/angular/masthead';
import { SkipLink } from '@unofficial-krds/angular/skip-link';

@Component({
  selector: 'docs-identifier-example',
  standalone: true,
  imports: [Footer, Header, Masthead, SkipLink],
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
    </main>
    <krds-footer
      [serviceLogo]="serviceLogo"
      [contacts]="contacts"
      [utilityLinks]="links"
      [privacyPolicy]="privacy"
      [policyLinks]="links"
      copyrightText="Independent local specimen"
      [institution]="institution"
    />`,
})
export class IdentifierExample {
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
  readonly institution = {
    institutionName: '독립 예제 운영기관',
    logo: {
      src: '/krds/previews/angular/local-assets/specimen-logo.svg',
      alt: '독립 예제 운영기관',
    },
    relationshipText: '독립 예제 운영기관이 운영하는 예제 서비스입니다.',
    theme: 'light' as const,
  };
}
