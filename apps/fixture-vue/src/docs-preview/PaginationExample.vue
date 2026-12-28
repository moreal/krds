<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from '@unofficial-krds/vue';

const page = ref(1);
</script>

<template>
  <Pagination
    :page="page"
    :page-count="12"
    :href-for-page="next => `#local-results-${next}`"
    @page-change="page = $event.page"
  />
</template>
