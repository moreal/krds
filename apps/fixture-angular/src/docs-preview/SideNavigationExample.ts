import { Component } from '@angular/core';
import { SideNavigation } from '@unofficial-krds/angular/side-navigation';

@Component({
  selector: 'docs-side-navigation-example',
  standalone: true,
  imports: [SideNavigation],
  template: ` <krds-side-navigation
    [items]="items"
    currentId="apply-new"
    [defaultExpandedIds]="['apply']"
  />`,
})
export class SideNavigationExample {
  readonly items = [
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
