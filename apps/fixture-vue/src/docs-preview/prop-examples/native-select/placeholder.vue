<script setup lang="ts">
import NativeSelect from '@unofficial-krds/vue/native-select';
</script>

<template>
  <NativeSelect
    label="지역"
    name="region"
    required
    :options="[
      { value: '', label: '지역을 고르세요' },
      { value: 'seoul', label: '서울' },
      { value: 'busan', label: '부산' },
      { value: 'jeju', label: '제주' },
    ]"
  />
</template>
