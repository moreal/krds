<script setup lang="ts">
import { Checkbox } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';
</script>

<template>
  <FormExample>
    <Checkbox label="이용약관 동의" name="consent" value="agreed" />
  </FormExample>
</template>
