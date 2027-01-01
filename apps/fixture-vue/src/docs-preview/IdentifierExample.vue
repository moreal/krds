<script setup lang="ts">
import { Footer, Header, Masthead, SkipLink } from '@unofficial-krds/vue';
</script>

<template>
  <p role="note">
    공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가
    아닙니다.
  </p>
  <SkipLink
    :links="[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]"
  />
  <Masthead government-service />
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
    :institution="{
      institutionName: '독립 예제 운영기관',
      logo: {
        src: '/krds/previews/vue/local-assets/specimen-logo.svg',
        alt: '독립 예제 운영기관',
      },
      relationshipText: '독립 예제 운영기관이 운영하는 예제 서비스입니다.',
      theme: 'light',
    }"
  />
</template>
