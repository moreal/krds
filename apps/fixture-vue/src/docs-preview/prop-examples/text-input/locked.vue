<script setup lang="ts">
import TextInput from '@unofficial-krds/vue/text-input';
</script>

<template>
  <TextInput
    label="신청인 이름"
    name="applicant"
    default-value="홍길동"
    read-only
  />
</template>
