<script setup lang="ts">
import { StepIndicator } from '@unofficial-krds/vue';
</script>

<template>
  <StepIndicator
    mode="sequential"
    current-id="b"
    :steps="[
      { id: 'a', label: '약관 확인' },
      { id: 'b', label: '정보 입력' },
      { id: 'c', label: '신청 완료' },
    ]"
  />
</template>
