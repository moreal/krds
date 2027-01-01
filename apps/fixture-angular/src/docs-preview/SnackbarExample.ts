import { Component, signal } from '@angular/core';
import type { SnackbarMessage } from '@unofficial-krds/angular';
import { Button } from '@unofficial-krds/angular/button';
import { Snackbar } from '@unofficial-krds/angular/snackbar';

@Component({
  selector: 'docs-snackbar-example',
  standalone: true,
  imports: [Button, Snackbar],
  template: ` <button
      krdsButton
      id="snack-origin"
      variant="secondary"
      size="small"
      (click)="message.set(saved)"
    >
      신청 저장
    </button>
    <p role="status">{{ result() }}</p>
    <krds-snackbar
      [message]="message()"
      [action]="action"
      [durationMs]="null"
      fallbackFocusId="snack-origin"
      (action)="undo()"
      (dismiss)="message.set(null)"
    />`,
})
export class SnackbarExample {
  readonly saved: SnackbarMessage = {
    id: 'saved',
    title: '저장 완료',
    text: '예제 신청을 저장했습니다.',
  };
  readonly message = signal<SnackbarMessage | null>(this.saved);
  readonly result = signal('저장된 신청');
  readonly action = { kind: 'button' as const, id: 'undo', label: '실행 취소' };
  undo(): void {
    this.result.set('저장을 취소했습니다.');
    this.message.set(null);
  }
}
