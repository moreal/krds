import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';

@Component({
  selector: 'docs-secondary-button-example',
  standalone: true,
  imports: [Button],
  template: ` <button
      krdsButton
      variant="secondary"
      (click)="count.set(count() + 1)"
    >
      관심 목록에 담기
    </button>
    <p role="status">관심 목록 {{ count() }}건</p>`,
})
export class SecondaryButtonExample {
  readonly count = signal(0);
}
