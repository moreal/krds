<script setup lang="ts">
import { ref } from 'vue';
import Button from '@unofficial-krds/vue/button';
import Modal from '@unofficial-krds/vue/modal';

const open = ref(false);
</script>

<template>
  <Button @click="open = true">신청 취소</Button>
  <Modal
    title="신청을 취소할까요?"
    :open="open"
    @open-change="open = $event.open"
  >
    <p>취소하면 작성한 내용이 사라집니다.</p>
    <template #actions>
      <Button @click="open = false">취소하기</Button>
    </template>
  </Modal>
</template>
