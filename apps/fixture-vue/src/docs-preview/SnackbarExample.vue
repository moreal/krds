<script setup lang="ts">
import { ref } from 'vue';
import { Button, Snackbar, type SnackbarMessage } from '@unofficial-krds/vue';

const saved: SnackbarMessage = {
  id: 'saved',
  title: '저장 완료',
  text: '예제 신청을 저장했습니다.',
};
const message = ref<SnackbarMessage | null>(saved);
const result = ref('저장된 신청');

function undo() {
  result.value = '저장을 취소했습니다.';
  message.value = null;
}
</script>

<template>
  <Button
    id="snack-origin"
    variant="secondary"
    size="small"
    @click="message = saved"
    >신청 저장</Button
  >
  <p role="status">{{ result }}</p>
  <Snackbar
    :message="message"
    :action="{ kind: 'button', id: 'undo', label: '실행 취소' }"
    :duration-ms="null"
    fallback-focus-id="snack-origin"
    @action="undo"
    @dismiss="message = null"
  />
</template>
