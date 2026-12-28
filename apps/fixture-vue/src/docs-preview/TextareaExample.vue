<script setup lang="ts">
import { Textarea } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';
</script>

<template>
  <FormExample>
    <Textarea label="신청 사유" name="reason" :rows="5" />
  </FormExample>
</template>
