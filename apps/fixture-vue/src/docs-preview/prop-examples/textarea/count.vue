<script setup lang="ts">
import Textarea from '@unofficial-krds/vue/textarea';
</script>

<template>
  <Textarea
    label="신청 사유"
    name="reason"
    default-value="이사한 곳의 주소를 바꾸려고 합니다."
    :max-length="200"
  />
</template>
