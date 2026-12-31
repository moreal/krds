import { Component } from '@angular/core';
import { Breadcrumb } from '@unofficial-krds/angular/breadcrumb';

@Component({
  selector: 'app-example',
  imports: [Breadcrumb],
  template: `
    <krds-breadcrumb
      [home]="{ href: '/', label: '홈' }"
      [items]="[{ id: 'cert', label: '증명서', href: '/cert' }]"
    />
  `,
})
export class Example {}
