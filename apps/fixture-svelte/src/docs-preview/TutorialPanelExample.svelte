<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import TutorialPanel from '@unofficial-krds/svelte/tutorial-panel';
  const targets: Record<string, { id: string; label: string }> = {
    one: { id: 'applicant-name', label: '신청인 이름' },
    two: { id: 'save-application', label: '신청 저장' },
  };
  let task = $state<string | null>('apply');
  let step = $state<string | null>(null);
  function move(id: string | null) {
    step = id;
    if (id) document.getElementById(targets[id].id)?.focus();
  }
</script>

<div class="preview-stack preview-beside-panel">
  <label for="applicant-name">신청인 이름</label>
  <input id="applicant-name" data-active-target={step === 'one'} />
  <div id="applicant-name-after"></div>
  <Button
    id="save-application"
    variant="secondary"
    size="small"
    data-active-target={step === 'two'}
  >
    신청 저장
  </Button>
  <div id="save-application-after"></div>
  <p role="status">현재 대상: {step ? targets[step].label : '없음'}</p>
  <Button id="tutorial-fallback" variant="tertiary" size="small">
    도움말로 돌아가기
  </Button>
</div>
<TutorialPanel
  tasks={[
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
  activeTaskId={task}
  activeStepId={step}
  running={step !== null}
  defaultOpen
  defaultActivePanel="tutorial"
  startActionId="tutorial-start"
  fallbackFocusId="tutorial-fallback"
  onStart={({ taskId, stepId }) => {
    task = taskId;
    move(stepId);
  }}
  onTaskChange={({ id }) => {
    task = id;
    step = null;
  }}
  onStepChange={({ id }) => move(id)}
  onStop={() => (step = null)}
/>
