<script setup lang="ts">
import RadioGroup from '@unofficial-krds/vue/radio-group';
</script>

<template>
  <RadioGroup
    label="받는 방법"
    name="delivery"
    default-value="online"
    :options="[
      { value: 'online', label: '온라인으로 받기' },
      { value: 'visit', label: '창구에서 받기' },
    ]"
  />
</template>
