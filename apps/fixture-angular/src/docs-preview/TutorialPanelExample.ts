import { Component, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { TutorialPanel } from '@unofficial-krds/angular/tutorial-panel';

@Component({
  selector: 'docs-tutorial-panel-example',
  standalone: true,
  imports: [Button, TutorialPanel],
  template: ` <div class="preview-stack preview-beside-panel">
      <label for="applicant-name">신청인 이름</label>
      <input id="applicant-name" [attr.data-active-target]="step() === 'one'" />
      <div id="applicant-name-after"></div>
      <button
        krdsButton
        id="save-application"
        variant="secondary"
        size="small"
        [attr.data-active-target]="step() === 'two'"
      >
        신청 저장
      </button>
      <div id="save-application-after"></div>
      <p role="status">현재 대상: {{ label() }}</p>
      <button krdsButton id="tutorial-fallback" variant="tertiary" size="small">
        도움말로 돌아가기
      </button>
    </div>
    <krds-tutorial-panel
      [tasks]="tasks"
      activeTaskId="apply"
      [activeStepId]="step()"
      [running]="step() !== null"
      [defaultOpen]="true"
      defaultActivePanel="tutorial"
      startActionId="tutorial-start"
      fallbackFocusId="tutorial-fallback"
      (start)="move($event.stepId)"
      (stepChange)="move($event.id)"
      (stop)="step.set(null)"
    />`,
})
export class TutorialPanelExample {
  readonly step = signal<string | null>(null);
  readonly targets: Record<string, { id: string; label: string }> = {
    one: { id: 'applicant-name', label: '신청인 이름' },
    two: { id: 'save-application', label: '신청 저장' },
  };
  readonly tasks = [
    {
      id: 'apply',
      title: '예제 신청하기',
      steps: [
        {
          id: 'one',
          title: '이름 입력',
          targetId: 'applicant-name',
          instruction: '신청인 이름을 입력하세요',
        },
        {
          id: 'two',
          title: '신청 저장',
          targetId: 'save-application',
          instruction: '저장을 눌러 완료하세요',
        },
      ],
    },
  ];
  label(): string {
    const step = this.step();
    return step ? this.targets[step].label : '없음';
  }
  move(id: string | null): void {
    this.step.set(id);
    if (id) document.getElementById(this.targets[id].id)?.focus();
  }
}
