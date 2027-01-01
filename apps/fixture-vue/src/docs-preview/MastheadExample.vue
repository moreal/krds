<script setup lang="ts">
import { Header, Masthead, SkipLink } from '@unofficial-krds/vue';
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
</template>
