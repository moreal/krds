<script setup lang="ts">
import { ref } from 'vue';
import { BottomSheet, Button, RadioGroup } from '@unofficial-krds/vue';

const open = ref(true);
const region = ref<string | null>('seoul');
</script>

<template>
  <Button
    id="sheet-opener"
    variant="secondary"
    size="small"
    aria-haspopup="dialog"
    :aria-expanded="open"
    @click="open = true"
    >지역 선택 열기</Button
  >
  <BottomSheet
    title="지역 선택"
    description="예제 지역을 선택하세요"
    :open="open"
    :dismiss-on-outside="false"
    return-focus-id="sheet-opener"
    @open-change="open = $event.open"
  >
    <RadioGroup
      v-model="region"
      label="거주 지역"
      name="region"
      :options="[
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
      ]"
    />
  </BottomSheet>
  <p role="status">선택 지역: {{ region === 'seoul' ? '서울' : '부산' }}</p>
</template>
