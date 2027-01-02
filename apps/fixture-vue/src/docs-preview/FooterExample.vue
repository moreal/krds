<script setup lang="ts">
import { Footer, Header, SkipLink } from '@unofficial-krds/vue';
</script>

<template>
  <SkipLink
    :links="[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]"
  />
  <Header
    :home="{
      href: '#local-home',
      label: '예제 서비스 홈',
      logo: {
        src: '/krds/previews/vue/local-assets/specimen-logo.svg',
        alt: '예제 서비스 홈',
      },
    }"
    :utility-items="[]"
    :main-navigation="[]"
  />
  <main id="main-content" tabindex="-1">
    <h2>독립 로컬 예제</h2>
  </main>
  <Footer
    :service-logo="{
      src: '/krds/previews/vue/local-assets/specimen-logo.svg',
      alt: '예제 서비스',
    }"
    :contacts="[{ label: '예제 문의', text: '로컬 예제 연락처' }]"
    :utility-links="[{ id: 'policy', label: '이용약관', href: '#local-policy' }]"
    :privacy-policy="{ label: '개인정보처리방침', href: '#local-privacy' }"
    :policy-links="[{ id: 'policy', label: '이용약관', href: '#local-policy' }]"
    copyright-text="Independent local specimen"
  />
</template>
