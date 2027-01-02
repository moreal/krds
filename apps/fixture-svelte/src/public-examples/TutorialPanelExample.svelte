<script lang="ts">
import TutorialPanel from '@unofficial-krds/svelte/tutorial-panel';
import type { TutorialPanelProps } from '@unofficial-krds/svelte';
let task = $state<string | null>('apply');
let step = $state<string | null>(null);
const props = {
  "tasks": [
    {
      "id": "apply",
      "title": "예제 신청하기",
      "steps": [
        {
          "id": "one",
          "title": "이름 입력",
          "targetId": "applicant-name",
          "instruction": "신청인 이름을 입력하세요"
        },
        {
          "id": "two",
          "title": "신청 저장",
          "targetId": "save-application",
          "instruction": "저장을 눌러 완료하세요"
        }
      ]
    }
  ],
  "defaultRunning": false,
  "defaultOpen": true,
  "defaultActivePanel": "tutorial",
  "startActionId": "tutorial-start",
  "fallbackFocusId": "tutorial-fallback"
} satisfies Partial<TutorialPanelProps>;
</script>
<section data-example="tutorial-panel"><TutorialPanel {...props} activeTaskId={task} activeStepId={step} onTaskChange={({id})=>{task=id;step=null;}} onStepChange={({id})=>{step=id;}}/></section>
