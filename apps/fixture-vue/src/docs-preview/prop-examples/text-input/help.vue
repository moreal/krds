<script setup lang="ts">
import TextInput from '@unofficial-krds/vue/text-input';
</script>

<template>
  <TextInput
    label="신청인 이름"
    name="applicant"
    autocomplete="name"
    help-id="name-help"
  />
  <p id="name-help">주민등록증에 적힌 이름을 입력하세요.</p>
</template>
