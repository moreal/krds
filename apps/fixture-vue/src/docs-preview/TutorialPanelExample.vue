<script setup lang="ts">
import { ref } from 'vue';
import { Button, TutorialPanel } from '@unofficial-krds/vue';

const targets: Record<string, { id: string; label: string }> = {
  one: { id: 'applicant-name', label: '신청인 이름' },
  two: { id: 'save-application', label: '신청 저장' },
};
const task = ref<string | null>('apply');
const step = ref<string | null>(null);

function move(id: string | null) {
  step.value = id;
  if (id) document.getElementById(targets[id].id)?.focus();
}
</script>

<template>
  <div class="preview-stack preview-beside-panel">
    <label for="applicant-name">신청인 이름</label>
    <input id="applicant-name" :data-active-target="step === 'one'" />
    <div id="applicant-name-after" />
    <Button
      id="save-application"
      variant="secondary"
      size="small"
      :data-active-target="step === 'two'"
      >신청 저장</Button
    >
    <div id="save-application-after" />
    <p role="status">현재 대상: {{ step ? targets[step].label : '없음' }}</p>
    <Button id="tutorial-fallback" variant="tertiary" size="small"
      >도움말로 돌아가기</Button
    >
  </div>
  <TutorialPanel
    default-open
    default-active-panel="tutorial"
    :tasks="[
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
    ]"
    :active-task-id="task"
    :active-step-id="step"
    :running="step !== null"
    start-action-id="tutorial-start"
    fallback-focus-id="tutorial-fallback"
    @start="
      task = $event.taskId;
      move($event.stepId);
    "
    @task-change="
      task = $event.id;
      step = null;
    "
    @step-change="move($event.id)"
    @stop="step = null"
  />
</template>
