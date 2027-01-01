<script setup lang="ts">
import { HelpPanel } from '@unofficial-krds/vue';
</script>

<template>
  <HelpPanel
    default-open
    :topics="[
      {
        id: 'eligibility',
        title: '신청 자격',
        content: '예제 신청 자격 도움말',
        relatedLinks: [{ label: '이용약관', href: '#local-policy' }],
      },
      {
        id: 'documents',
        title: '제출 서류',
        content: '예제 제출 서류 도움말',
        relatedLinks: [],
      },
    ]"
  />
</template>
