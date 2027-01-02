<script setup lang="ts">
import RadioGroup from '@unofficial-krds/vue/radio-group';
</script>

<template>
  <RadioGroup
    label="방문 시간"
    name="time"
    default-value="am"
    appearance="chip"
    :options="[
      { value: 'am', label: '오전' },
      { value: 'pm', label: '오후' },
    ]"
  />
</template>
