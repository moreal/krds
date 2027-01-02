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
const footer = {
  serviceLogo: {
    src: '/krds/previews/vue/local-assets/specimen-logo.svg',
    alt: '예제 서비스',
  },
  contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
  utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  privacyPolicy: { href: '#local-privacy' },
  policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
  copyrightText: 'Independent local specimen',
};
const institution = {
  institutionName: '독립 예제 운영기관',
  logo: {
    src: '/krds/previews/vue/local-assets/specimen-logo.svg',
  },
  theme: 'light',
} as const;
</script>

<template>
  <p role="note">
    공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
    아닙니다.
  </p>
  <PageFrame
    :government-service="true"
    :institution="institution"
    :header="header"
    :footer="footer"
  >
    <h2>독립 로컬 예제</h2>
  </PageFrame>
</template>
