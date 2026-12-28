<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@unofficial-krds/vue';

const count = ref(0);
</script>

<template>
  <Button variant="secondary" @click="count++">관심 목록에 담기</Button>
  <p role="status">관심 목록 {{ count }}건</p>
</template>
