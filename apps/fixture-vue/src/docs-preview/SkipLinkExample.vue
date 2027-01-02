<script setup lang="ts">
import { Button, PageFrame } from '@unofficial-krds/vue';

const header = {
  home: {
    href: '#local-home',
    label: '예제 서비스 홈',
    logo: {
      src: '/krds/previews/vue/local-assets/specimen-logo.svg',
      alt: '예제 서비스 홈',
    },
  },
  utilityItems: [],
  mainNavigation: [],
};
</script>

<template>
  <PageFrame :government-service="false" :header="header">
    <h2>신청 본문</h2>
    <Button variant="secondary" size="small">신청서 작성</Button>
  </PageFrame>
</template>
