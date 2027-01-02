<script lang="ts">
import StepIndicator from '@unofficial-krds/svelte/step-indicator';
import type { StepIndicatorProps } from '@unofficial-krds/svelte';
const props: StepIndicatorProps = {
  "currentId": "b", "steps": [
    {
      "id": "a",
      "label": "약관 확인"
    },
    {
      "id": "b",
      "label": "정보 입력"
    },
    {
      "id": "c",
      "label": "신청 완료"
    }
  ],
  "mode": "sequential"
};
</script>
<section data-example="step-indicator"><StepIndicator {...props}/></section>
