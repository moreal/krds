import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';

@Component({
  selector: 'app-example',
  imports: [Button],
  template: `
    <button krdsButton [disabled]="true">다음</button>
  `,
})
export class Example {}
