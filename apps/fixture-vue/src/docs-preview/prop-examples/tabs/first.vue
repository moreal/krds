<script setup lang="ts">
import Tabs from '@unofficial-krds/vue/tabs';
</script>

<template>
  <Tabs
    label="민원 안내"
    default-value="documents"
    :items="[
      { value: 'guide', label: '신청 안내' },
      { value: 'documents', label: '제출 서류' },
      { value: 'result', label: '결과 확인' },
    ]"
  >
    <template #guide>신청 자격과 기간을 확인하세요.</template>
    <template #documents>신분증 사본이 필요합니다.</template>
    <template #result>심사 결과는 문자로 알려 드립니다.</template>
  </Tabs>
</template>
