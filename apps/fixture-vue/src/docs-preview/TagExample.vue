<script setup lang="ts">
import { ref } from 'vue';
import { Tag } from '@unofficial-krds/vue';

const ids = ref<readonly string[]>([]);
</script>

<template>
  <Tag
    mode="toggle"
    :items="[{ id: 'a', label: '서울' }, { id: 'b', label: '부산' }]"
    :selected-ids="ids"
    @selection-change="ids = $event.ids"
  />
  <p role="status">선택 지역: {{ ids.map(id => (id === 'a' ? '서울' : '부산')).join(', ') || '없음' }}</p>
</template>
