<script setup lang="ts">
import { ref } from 'vue';
import { Button, Resize } from '@unofficial-krds/vue';

const value = ref('100');
</script>

<template>
  <Resize :value="value" @value-change="value = $event.value" />
  <section :style="{ fontSize: `${value}%` }">
    확대된 예제 내용과 <Button variant="secondary" size="small">작업</Button>
  </section>
</template>
