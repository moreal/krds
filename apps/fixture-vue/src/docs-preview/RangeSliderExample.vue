<script setup lang="ts">
import { RangeSlider } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';
</script>

<template>
  <FormExample>
    <RangeSlider
      label="예제 비율"
      name="ratio"
      :min="0"
      :max="100"
      :step="10"
      :default-value="50"
    />
  </FormExample>
</template>
