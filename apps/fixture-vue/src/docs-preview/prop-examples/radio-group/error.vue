<script setup lang="ts">
import RadioGroup from '@unofficial-krds/vue/radio-group';
</script>

<template>
  <RadioGroup
    label="받는 방법"
    name="delivery"
    invalid
    error-id="delivery-error"
    :options="[
      { value: 'online', label: '온라인으로 받기' },
      { value: 'visit', label: '창구에서 받기' },
    ]"
  />
  <p id="delivery-error">받는 방법을 고르세요.</p>
</template>
