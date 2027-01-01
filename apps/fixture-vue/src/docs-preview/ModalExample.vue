<script setup lang="ts">
import { ref } from 'vue';
import { Button, Modal } from '@unofficial-krds/vue';

const open = ref(false);
</script>

<template>
  <Button
    id="modal-opener"
    variant="secondary"
    size="small"
    aria-haspopup="dialog"
    :aria-expanded="open"
    @click="open = true"
    >열기</Button
  >
  <Modal
    title="확인"
    :open="open"
    return-focus-id="modal-opener"
    @open-change="open = $event.open"
  >
    <p>변경 내용을 확인하세요.</p>
  </Modal>
</template>
