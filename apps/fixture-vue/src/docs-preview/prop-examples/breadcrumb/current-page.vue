<script setup lang="ts">
import Breadcrumb from '@unofficial-krds/vue/breadcrumb';
</script>

<template>
  <Breadcrumb
    :home="{ href: '/', label: '홈' }"
    :items="[{ id: 'cert', label: '증명서', href: '/cert' }]"
    :omit-current="false"
    :current-item="{ id: 'issue', label: '등본 발급' }"
  />
</template>
