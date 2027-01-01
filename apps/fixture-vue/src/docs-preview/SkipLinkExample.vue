<script setup lang="ts">
import { Button, Header, SkipLink } from '@unofficial-krds/vue';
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
    <h2>신청 본문</h2>
    <Button variant="secondary" size="small">신청서 작성</Button>
  </main>
</template>
