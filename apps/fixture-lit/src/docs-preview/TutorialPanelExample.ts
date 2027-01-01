import { html } from 'lit';
import { Example } from './Example';

const targets: Record<string, { id: string; label: string }> = {
  one: { id: 'applicant-name', label: '신청인 이름' },
  two: { id: 'save-application', label: '신청 저장' },
};

export class TutorialPanelExample extends Example {
  static override properties = { step: { state: true } };
  declare step: string | null;

  constructor() {
    super();
    this.step = null;
  }

  private move(id: string | null) {
    this.step = id;
    if (id) document.getElementById(targets[id].id)?.focus();
  }

  override render() {
    return html`
      <div class="preview-stack preview-beside-panel">
        <label for="applicant-name">신청인 이름</label>
        <input id="applicant-name" data-active-target=${this.step === 'one'} />
        <div id="applicant-name-after"></div>
        <krds-button
          id="save-application"
          variant="secondary"
          size="small"
          data-active-target=${this.step === 'two'}
          >신청 저장</krds-button
        >
        <div id="save-application-after"></div>
        <p role="status">현재 대상: ${this.step ? targets[this.step].label : '없음'}</p>
        <krds-button id="tutorial-fallback" variant="tertiary" size="small"
          >도움말로 돌아가기</krds-button
        >
      </div>
      <krds-tutorial-panel
        default-open
        default-active-panel="tutorial"
        .tasks=${[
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
        ]}
        .activeTaskId=${'apply'}
        .activeStepId=${this.step}
        .running=${this.step !== null}
        start-action-id="tutorial-start"
        fallback-focus-id="tutorial-fallback"
        @start=${(event: CustomEvent<{ stepId: string }>) => this.move(event.detail.stepId)}
        @step-change=${(event: CustomEvent<{ id: string | null }>) => this.move(event.detail.id)}
        @stop=${() => {
          this.step = null;
        }}
      ></krds-tutorial-panel>
    `;
  }
}
