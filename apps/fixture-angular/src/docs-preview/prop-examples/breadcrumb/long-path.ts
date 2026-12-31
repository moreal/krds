import { Component } from '@angular/core';
import { Breadcrumb } from '@unofficial-krds/angular/breadcrumb';

@Component({
  selector: 'app-example',
  imports: [Breadcrumb],
  template: `
    <krds-breadcrumb
      [home]="{ href: '/', label: '홈' }"
      [items]="[
        { id: 'civil', label: '민원', href: '/civil' },
        { id: 'cert', label: '증명서', href: '/cert' },
        { id: 'resident', label: '주민등록', href: '/resident' },
      ]"
      [maxVisible]="3"
    />
  `,
})
export class Example {}
