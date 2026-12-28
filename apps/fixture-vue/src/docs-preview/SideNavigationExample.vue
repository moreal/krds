<script setup lang="ts">
import { SideNavigation } from '@unofficial-krds/vue';
</script>

<template>
  <SideNavigation
    current-id="apply-new"
    :default-expanded-ids="['apply']"
    :items="[
      { id: 'home', label: '홈', href: '#local-home' },
      {
        id: 'apply',
        label: '신청',
        children: [
          { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
          { id: 'history', label: '신청 내역', href: '#local-history' },
        ],
      },
      { id: 'support', label: '지원', href: '#local-support' },
    ]"
  />
</template>
