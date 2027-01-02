import { Component } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';

@Component({
  selector: 'app-example',
  imports: [Button],
  template: `
    <button krdsButton size="large">신청하기</button>
  `,
})
export class Example {}
