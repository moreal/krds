import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Modal } from '@unofficial-krds/angular/modal';

@Component({
  selector: 'docs-modal-example',
  standalone: true,
  imports: [Button, Modal],
  template: ` <button
      krdsButton
      id="modal-opener"
      variant="secondary"
      size="small"
      aria-haspopup="dialog"
      [attr.aria-expanded]="open()"
      (click)="open.set(true)"
    >
      열기
    </button>
    <krds-modal
      id="confirm-modal"
      title="확인"
      returnFocusId="modal-opener"
      [open]="open()"
      (openChange)="open.set($event.open)"
      ><p>변경 내용을 확인하세요.</p></krds-modal
    >`,
})
export class ModalExample {
  readonly open = signal(false);
}
