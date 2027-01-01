<script setup lang="ts">
import { Footer } from '@unofficial-krds/vue';
</script>

<template>
  <Footer
    :service-logo="{
      src: '/krds/previews/vue/local-assets/specimen-logo.svg',
      alt: '예제 서비스',
    }"
    :contacts="[{ label: '예제 문의', text: '로컬 예제 연락처' }]"
    :utility-links="[
      { id: 'policy', label: '이용약관', href: '#local-policy' },
    ]"
    :privacy-policy="{ label: '개인정보처리방침', href: '#local-privacy' }"
    :policy-links="[{ id: 'policy', label: '이용약관', href: '#local-policy' }]"
    copyright-text="Independent local specimen"
    :institution="{
      institutionName: '독립 예제 운영기관',
      logo: {
        src: '/krds/previews/vue/local-assets/specimen-logo.svg',
        alt: '독립 예제 운영기관',
      },
      relationshipText: '독립 운영기관이 운영하는 예제 서비스입니다.',
    }"
  />
</template>
