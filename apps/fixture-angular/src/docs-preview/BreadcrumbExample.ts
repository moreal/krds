import { Component } from '@angular/core';
import { Breadcrumb } from '@unofficial-krds/angular/breadcrumb';

@Component({
  selector: 'docs-breadcrumb-example',
  standalone: true,
  imports: [Breadcrumb],
  template: ` <krds-breadcrumb
    [home]="home"
    [items]="items"
    [currentItem]="current"
    [omitCurrent]="true"
  />`,
})
export class BreadcrumbExample {
  readonly home = { label: '홈', href: '#local-home' };
  readonly items = [{ id: 'apply', label: '신청', href: '#local-apply' }];
  readonly current = { id: 'detail', label: '신청 상세' };
}
