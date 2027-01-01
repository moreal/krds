import { Component, signal } from '@angular/core';
import { BackButton } from '@unofficial-krds/angular/back-button';

@Component({
  selector: 'docs-back-button-example',
  standalone: true,
  imports: [BackButton],
  template: ` <krds-back-button
      label="뒤로가기"
      [canGoBack]="true"
      (backRequest)="screen.set('신청 안내')"
    />
    <p role="status">현재 화면: {{ screen() }}</p>`,
})
export class BackButtonExample {
  readonly screen = signal('신청 상세');
}
