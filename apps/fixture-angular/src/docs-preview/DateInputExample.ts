import { Component, signal } from '@angular/core';
import type { DateValue } from '@unofficial-krds/angular';
import { DateInput } from '@unofficial-krds/angular/date-input';

@Component({
  selector: 'docs-date-input-example',
  standalone: true,
  imports: [DateInput],
  template: ` <krds-date-input
      id="visit-date"
      label="방문일"
      name="visit"
      referenceDate="2024-02-15"
      [value]="date()"
      (valueChange)="date.set($event.value)"
    />
    <p role="status">입력한 날짜: {{ date() ?? '없음' }}</p>`,
})
export class DateInputExample {
  readonly date = signal<DateValue>(null);
}
