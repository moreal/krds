import { Component, signal } from '@angular/core';
import type { ToastMessage } from '@unofficial-krds/angular';
import { Button } from '@unofficial-krds/angular/button';
import { Toast } from '@unofficial-krds/angular/toast';

@Component({
  selector: 'docs-toast-example',
  standalone: true,
  imports: [Button, Toast],
  template: ` <button
      krdsButton
      variant="secondary"
      size="small"
      (click)="save()"
    >
      신청 저장
    </button>
    <p id="example-saved-result">
      {{ saved() ? '신청이 저장되었습니다.' : '저장 전입니다.' }}
    </p>
    <krds-toast [message]="message()" (dismiss)="message.set(null)" />`,
})
export class ToastExample {
  readonly saved = signal(false);
  readonly message = signal<ToastMessage | null>(null);
  save(): void {
    this.saved.set(true);
    this.message.set({
      id: 'saved',
      text: '신청이 저장되었습니다.',
      tone: 'information',
      persistentResultId: 'example-saved-result',
    });
  }
}
