<script setup lang="ts">
import Textarea from '@unofficial-krds/vue/textarea';
</script>

<template>
  <Textarea
    label="신청 사유"
    name="reason"
    :rows="2"
    invalid
    error-id="reason-error"
  />
  <p id="reason-error">신청 사유를 10자 이상 적으세요.</p>
</template>
