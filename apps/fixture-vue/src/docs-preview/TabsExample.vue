<script setup lang="ts">
import { Tabs } from '@unofficial-krds/vue';
</script>

<template>
  <Tabs
    label="안내"
    :items="[
      { value: 'overview', label: '개요' },
      { value: 'details', label: '상세' },
    ]"
  >
    <template #overview>개요 내용</template>
    <template #details>상세 내용</template>
  </Tabs>
</template>
