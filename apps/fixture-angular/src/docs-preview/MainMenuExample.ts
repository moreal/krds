import { Component } from '@angular/core';
import { MainMenu } from '@unofficial-krds/angular/main-menu';

@Component({
  selector: 'docs-main-menu-example',
  standalone: true,
  imports: [MainMenu],
  template: ` <krds-main-menu [items]="items" currentId="home" />`,
})
export class MainMenuExample {
  readonly items = [
    { id: 'home', label: '홈', href: '#local-home' },
    { id: 'support', label: '지원', href: '#local-support' },
  ];
}
