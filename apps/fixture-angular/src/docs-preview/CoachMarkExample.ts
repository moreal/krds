import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { CoachMark } from '@unofficial-krds/angular/coach-mark';

@Component({
  selector: 'docs-coach-mark-example',
  standalone: true,
  imports: [Button, CoachMark],
  template: ` <div class="preview-stack">
      <button
        krdsButton
        id="example-tour-start"
        variant="secondary"
        size="small"
        (click)="open.set(true)"
      >
        따라하기 시작
      </button>
      <label for="example-target">신청인 이름</label>
      <input id="example-target" />
      <div id="example-target-after"></div>
    </div>
    <krds-coach-mark
      [steps]="steps"
      [boundaries]="boundaries"
      [open]="open()"
      startActionId="example-tour-start"
      (openChange)="open.set($event.open)"
    />`,
})
export class CoachMarkExample {
  readonly open = signal(false);
  readonly steps = [
    {
      id: 'name',
      targetId: 'example-target',
      title: '이름 입력',
      instruction: '신청인 이름을 입력하세요.',
    },
  ];
  readonly boundaries = [
    { targetId: 'example-target', insertionBoundaryId: 'example-target-after' },
  ];
}
