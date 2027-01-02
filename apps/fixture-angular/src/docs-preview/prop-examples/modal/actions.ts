import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Modal } from '@unofficial-krds/angular/modal';

@Component({
  selector: 'app-example',
  imports: [Button, Modal],
  template: `
    <button krdsButton (click)="open.set(true)">신청 취소</button>
    <krds-modal
      id="example-modal"
      title="신청을 취소할까요?"
      [open]="open()"
      (openChange)="open.set($event.open)"
    >
      <p>취소하면 작성한 내용이 사라집니다.</p>
      <button krdsButton krdsModalActions (click)="open.set(false)">취소하기</button>
    </krds-modal>
  `,
})
export class Example {
  readonly open = signal(false);
}
