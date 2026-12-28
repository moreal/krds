<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from '@unofficial-krds/vue';

const requests = ref(0);
</script>

<template>
  <Carousel
    autoplay
    :interval-ms="6000"
    :items="[
      { id: 'a', label: '신청 안내', content: '첫 번째 신청 안내' },
      { id: 'b', label: '서류 안내', content: '두 번째 서류 안내' },
      { id: 'c', label: '문의 안내', content: '세 번째 문의 안내' },
    ]"
    @playing-change="requests++"
  />
  <p role="status">자동 재생 요청 {{ requests }}회</p>
</template>
