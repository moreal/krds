<script setup lang="ts">
import { PageFrame } from '@unofficial-krds/vue';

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
  <p role="note">
    공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
    아닙니다.
  </p>
  <PageFrame :government-service="true" :header="header">
    <h2>독립 로컬 예제</h2>
  </PageFrame>
</template>
