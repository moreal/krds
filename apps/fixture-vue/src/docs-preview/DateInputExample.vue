<script setup lang="ts">
import { ref } from 'vue';
import { DateInput } from '@unofficial-krds/vue';

const date = ref<string | null>(null);
</script>

<template>
  <DateInput v-model="date" name="visit" label="방문일" reference-date="2024-02-15" />
  <p role="status">입력한 날짜: {{ date ?? '없음' }}</p>
</template>
