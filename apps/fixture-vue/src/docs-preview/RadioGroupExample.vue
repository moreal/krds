<script setup lang="ts">
import { RadioGroup } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';
</script>

<template>
  <FormExample>
    <RadioGroup
      label="거주 지역"
      name="region"
      :options="[
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
        { value: 'jeju', label: '제주', disabled: true },
      ]"
    />
  </FormExample>
</template>
