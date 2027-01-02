<script setup lang="ts">
import TextInput from '@unofficial-krds/vue/text-input';
</script>

<template>
  <TextInput
    label="인증번호"
    name="code"
    type="text"
    input-mode="numeric"
    autocomplete="one-time-code"
  />
</template>
