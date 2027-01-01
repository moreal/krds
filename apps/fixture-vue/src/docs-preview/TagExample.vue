<script setup lang="ts">
import { ref } from 'vue';
import { Tag } from '@unofficial-krds/vue';

const regions = [
  { id: 'a', label: '서울' },
  { id: 'b', label: '부산' },
  { id: 'c', label: '대구' },
  { id: 'd', label: '인천' },
  { id: 'e', label: '광주' },
];
const ids = ref<readonly string[]>([]);
</script>

<template>
  <Tag
    mode="toggle"
    :items="regions"
    :visible-count="3"
    :selected-ids="ids"
    @selection-change="ids = $event.ids"
  />
  <p role="status">선택 지역: {{
      regions
        .filter(({ id }) => ids.includes(id))
        .map(({ label }) => label)
        .join(', ') || '없음'
    }}</p>
</template>
