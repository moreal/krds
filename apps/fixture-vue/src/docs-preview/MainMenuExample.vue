<script setup lang="ts">
import { MainMenu } from '@unofficial-krds/vue';
</script>

<template>
  <MainMenu
    current-id="home"
    :items="[
      { id: 'home', label: '홈', href: '#local-home' },
      { id: 'support', label: '지원', href: '#local-support' },
    ]"
  />
</template>
