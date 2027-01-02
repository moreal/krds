import { Component, computed, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { RadioGroup } from '@unofficial-krds/angular/radio-group';
import { TextInput } from '@unofficial-krds/angular/text-input';

@Component({
  selector: 'app-form-errors',
  imports: [Button, RadioGroup, TextInput],
  template: `
    <form novalidate (submit)="submit($event)" style="display: grid; gap: var(--krds-gap-7)">
      <div>
        <krds-text-input
          id="applicant"
          label="신청인 이름"
          name="applicant"
          required
          [value]="name()"
          (valueChange)="name.set($event.value)"
          [invalid]="nameMissing()"
          errorId="applicant-error"
        />
        @if (nameMissing()) { <p id="applicant-error" style="color: var(--krds-light-color-text-danger)">신청인 이름을 입력하세요.</p> }
      </div>
      <div>
        <krds-radio-group
          label="받는 방법"
          name="delivery"
          required
          [options]="deliveryOptions"
          [value]="delivery()"
          (valueChange)="delivery.set($event.value)"
          [invalid]="deliveryMissing()"
          errorId="delivery-error"
        />
        @if (deliveryMissing()) { <p id="delivery-error" style="color: var(--krds-light-color-text-danger)">받는 방법을 고르세요.</p> }
      </div>
      <div><button krdsButton type="submit">신청하기</button></div>
      <p role="status">{{ saved() ? '신청을 접수했습니다.' : '' }}</p>
    </form>
  `,
})
export class FormErrors {
  readonly deliveryOptions = [
    { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
    { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
  ];
  readonly name = signal('');
  readonly delivery = signal<string | null>(null);
  readonly checked = signal(false);
  readonly saved = signal(false);
  readonly nameMissing = computed(() => this.checked() && !this.name().trim());
  readonly deliveryMissing = computed(() => this.checked() && !this.delivery());

  submit(event: Event) {
    event.preventDefault();
    const firstMissing = !this.name().trim() ? 'applicant' : !this.delivery() ? 'delivery-online' : undefined;
    this.checked.set(true);
    this.saved.set(!firstMissing);
    if (firstMissing) document.getElementById(firstMissing)?.focus();
  }
}
