<script setup lang="ts">
import { ref } from 'vue';
import { BackButton } from '@unofficial-krds/vue';

const screen = ref('신청 상세');
</script>

<template>
  <BackButton label="뒤로가기" can-go-back @back-request="screen = '신청 안내'" />
  <p role="status">현재 화면: {{ screen }}</p>
</template>
