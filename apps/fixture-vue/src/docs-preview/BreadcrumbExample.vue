<script setup lang="ts">
import { Breadcrumb } from '@unofficial-krds/vue';
</script>

<template>
  <Breadcrumb
    :home="{ label: '홈', href: '#local-home' }"
    :items="[{ id: 'apply', label: '신청', href: '#local-apply' }]"
    :current-item="{ id: 'detail', label: '신청 상세' }"
    omit-current
  />
</template>
