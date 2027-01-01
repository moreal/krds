<script setup lang="ts">
import { TextList } from '@unofficial-krds/vue';
</script>

<template>
  <TextList
    ordered
    :items="[
      { id: 'one', content: '신청 조건 확인' },
      { id: 'two', content: '제출 서류 준비' },
    ]"
  />
</template>
