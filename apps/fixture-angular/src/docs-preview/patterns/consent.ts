import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { Checkbox } from '@unofficial-krds/angular/checkbox';
import { Modal } from '@unofficial-krds/angular/modal';

@Component({
  selector: 'app-consent',
  imports: [Button, Checkbox, Modal],
  template: `
    <div style="display: grid; gap: var(--krds-gap-7)">
      <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
      <div>
        <krds-checkbox
          id="required-consent"
          label="(필수) 개인정보 수집에 동의합니다"
          required
          [checked]="required()"
          (checkedChange)="changeRequired($event.checked)"
          [invalid]="missing()"
          errorId="required-consent-error"
        />
        @if (missing()) { <p id="required-consent-error" style="color: var(--krds-light-color-text-danger)">신청하려면 필수 안내에 동의해야 합니다.</p> }
      </div>
      <krds-checkbox
        id="optional-consent"
        label="(선택) 소식을 문자로 받습니다"
        [checked]="optional()"
        (checkedChange)="optional.set($event.checked)"
      />
      <div><button krdsButton (click)="review()">신청하기</button></div>
      <p role="status">{{ done() ? '신청을 접수했습니다.' : '' }}</p>
      <krds-modal
        id="consent-modal"
        title="이대로 신청할까요?"
        [open]="open()"
        (openChange)="open.set($event.open)"
      >
        <p>문자 소식: {{ optional() ? '받음' : '받지 않음' }}</p>
        <button krdsButton krdsModalActions variant="tertiary" (click)="open.set(false)">돌아가기</button>
        <button krdsButton krdsModalActions (click)="confirm()">신청</button>
      </krds-modal>
    </div>
  `,
})
export class Consent {
  readonly required = signal(false);
  readonly optional = signal(false);
  readonly missing = signal(false);
  readonly open = signal(false);
  readonly done = signal(false);

  changeRequired(checked: boolean) {
    this.required.set(checked);
    this.missing.set(false);
  }

  review() {
    this.missing.set(!this.required());
    this.open.set(this.required());
    if (!this.required()) document.getElementById('required-consent')?.focus();
  }

  confirm() {
    this.open.set(false);
    this.done.set(true);
  }
}
