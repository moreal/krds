import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Spinner } from '@unofficial-krds/angular/spinner';

@Component({
  selector: 'docs-spinner-example',
  standalone: true,
  imports: [Button, Spinner],
  template: ` <div class="preview-stack">
    <krds-spinner
      [pending]="!done()"
      [value]="done() ? 100 : 40"
      label="신청 내역 불러오는 중"
      completionMessage="신청 내역을 불러왔습니다."
    />
    <button
      krdsButton
      variant="secondary"
      size="small"
      [disabled]="done()"
      (click)="done.set(true)"
    >
      작업 완료
    </button>
  </div>`,
})
export class SpinnerExample {
  readonly done = signal(false);
}
