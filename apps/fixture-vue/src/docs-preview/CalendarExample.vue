<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from '@unofficial-krds/vue';

const date = ref<string | null>(null);
</script>

<template>
  <Calendar v-model="date" label="방문 날짜" reference-date="2024-02-15" />
  <p role="status">선택한 날짜: {{ date ?? '없음' }}</p>
</template>
