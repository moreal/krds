import { Component, signal } from '@angular/core';
import { BottomSheet } from '@unofficial-krds/angular/bottom-sheet';
import { Button } from '@unofficial-krds/angular/button';
import { RadioGroup } from '@unofficial-krds/angular/radio-group';

@Component({
  selector: 'docs-bottom-sheet-example',
  standalone: true,
  imports: [BottomSheet, Button, RadioGroup],
  template: ` <button
      krdsButton
      id="sheet-opener"
      variant="secondary"
      size="small"
      aria-haspopup="dialog"
      [attr.aria-expanded]="open()"
      (click)="open.set(true)"
    >
      지역 선택 열기
    </button>
    <krds-bottom-sheet
      title="지역 선택"
      description="예제 지역을 선택하세요"
      [dismissOnOutside]="false"
      returnFocusId="sheet-opener"
      [open]="open()"
      (openChange)="open.set($event.open)"
    >
      <krds-radio-group
        label="거주 지역"
        name="region"
        [options]="options"
        [value]="region()"
        (valueChange)="region.set($event.value)"
      />
    </krds-bottom-sheet>
    <p role="status">
      선택 지역: {{ region() === 'seoul' ? '서울' : '부산' }}
    </p>`,
})
export class BottomSheetExample {
  readonly open = signal(true);
  readonly region = signal<string | null>('seoul');
  readonly options = [
    { value: 'seoul', label: '서울' },
    { value: 'busan', label: '부산' },
  ];
}
