import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Modal } from '@unofficial-krds/angular/modal';

@Component({
  selector: 'app-example',
  imports: [Button, Modal],
  template: `
    <button krdsButton (click)="open.set(true)">처리 기간 보기</button>
    <krds-modal
      id="example-modal"
      title="처리 기간"
      [closeOnOutsideClick]="true"
      [open]="open()"
      (openChange)="open.set($event.open)"
    >
      <p>접수한 날부터 7일 안에 처리합니다.</p>
    </krds-modal>
  `,
})
export class Example {
  readonly open = signal(false);
}
