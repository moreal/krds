<script setup lang="ts">
import { Identifier } from '@unofficial-krds/vue';
</script>

<template>
  <footer aria-label="예제 기관 정보">
    <p>로컬 예제 서비스 문의 안내</p>
    <Identifier
      institution-name="독립 예제 운영기관"
      :logo="{
        src: '/krds/previews/vue/local-assets/specimen-logo.svg',
        alt: '독립 예제 운영기관',
      }"
      relationship-text="독립 예제 운영기관이 운영하는 예제 서비스입니다."
    />
  </footer>
</template>
