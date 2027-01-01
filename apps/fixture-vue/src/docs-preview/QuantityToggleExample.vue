<script setup lang="ts">
import { QuantityToggle } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';
</script>

<template>
  <FormExample>
    <QuantityToggle
      label="신청 수량"
      name="quantity"
      unit="개"
      :min="0"
      :max="10"
      :step="1"
      :default-value="2"
    />
  </FormExample>
</template>
