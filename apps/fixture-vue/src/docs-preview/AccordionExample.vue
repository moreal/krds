<script setup lang="ts">
import { Accordion } from '@unofficial-krds/vue';
</script>

<template>
  <Accordion
    multiple
    :items="[
      { id: 'eligibility', title: '신청 자격', content: '예제 신청 자격 안내' },
      { id: 'documents', title: '제출 서류', content: '예제 제출 서류 안내' },
    ]"
  />
</template>
