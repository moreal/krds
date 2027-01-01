<script setup lang="ts">
import { Header, SkipLink } from '@unofficial-krds/vue';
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
    :utility-items="[
      { id: 'policy', label: '이용약관', href: '#local-policy' },
    ]"
    :main-navigation="[
      { id: 'home', label: '홈', href: '#local-home' },
      {
        id: 'apply',
        label: '신청',
        children: [
          { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
          { id: 'history', label: '신청 내역', href: '#local-history' },
        ],
      },
      { id: 'support', label: '지원', href: '#local-support' },
    ]"
  />
  <section id="main-content" tabindex="-1" style="min-height: 400px">
    <h1>예제 신청 서비스</h1>
    <p>지역별 신청 정보를 확인하세요.</p>
  </section>
</template>
