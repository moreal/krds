<script setup lang="ts">
import { TabBar } from '@unofficial-krds/vue';
</script>

<template>
  <TabBar
    current-id="home"
    :items="[
      { id: 'home', label: '홈', href: '#local-home', icon: 'home' },
      { id: 'apply', label: '신청', href: '#local-apply', icon: 'document' },
      { id: 'profile', label: '내 정보', href: '#local-profile', icon: 'person' },
    ]"
  />
</template>
