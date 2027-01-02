<script setup lang="ts">
import TextInput from '@unofficial-krds/vue/text-input';
</script>

<template>
  <TextInput
    label="휴대전화 번호"
    name="phone"
    type="tel"
    default-value="010-1234"
    invalid
    error-id="phone-error"
  />
  <p id="phone-error">휴대전화 번호 11자리를 입력하세요.</p>
</template>
