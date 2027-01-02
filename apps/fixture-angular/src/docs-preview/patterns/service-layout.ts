import { Component } from '@angular/core';
import { PageFrame } from '@unofficial-krds/angular/page-frame';

const header = {
  home: {
    href: '#local-home',
    label: '우리동네 안내소 홈',
    logo: { src: '/krds/previews/angular/local-assets/specimen-logo.svg', alt: '우리동네 안내소 홈' },
  },
  utilityItems: [{ id: 'sign-in', label: '로그인', href: '#local-sign-in' }],
  mainNavigation: [
    {
      id: 'guides',
      label: '생활 안내',
      children: [
        { id: 'moving', label: '이사', href: '#local-moving' },
        { id: 'parking', label: '주차', href: '#local-parking' },
      ],
    },
    { id: 'apply', label: '신청하기', href: '#local-apply' },
    { id: 'contact', label: '문의하기', href: '#local-contact' },
  ],
};
const footer = {
  serviceLogo: { src: '/krds/previews/angular/local-assets/specimen-logo.svg', alt: '우리동네 안내소' },
  contacts: [{ label: '문의', text: '평일 9시부터 18시까지' }],
  utilityLinks: [{ id: 'directions', label: '찾아오는 길', href: '#local-directions' }],
  privacyPolicy: { href: '#local-privacy' },
  policyLinks: [{ id: 'terms', label: '이용약관', href: '#local-terms' }],
  copyrightText: '우리동네 안내소는 예시로 지어낸 이름입니다.',
};

@Component({
  selector: 'app-service-layout',
  imports: [PageFrame],
  template: `
    <krds-page-frame [page]="page">
      <h1>이사한 뒤 할 일</h1>
      <p>주소를 바꾸고 주차 자리를 신청하는 방법을 안내합니다.</p>
    </krds-page-frame>
  `,
})
export class ServiceLayout {
  readonly page: PageFrame['page'] = { governmentService: false, header, footer };
}
