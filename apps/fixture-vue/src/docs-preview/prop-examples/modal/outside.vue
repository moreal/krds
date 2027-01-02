<script setup lang="ts">
import { ref } from 'vue';
import Button from '@unofficial-krds/vue/button';
import Modal from '@unofficial-krds/vue/modal';

const open = ref(false);
</script>

<template>
  <Button @click="open = true">처리 기간 보기</Button>
  <Modal
    title="처리 기간"
    close-on-outside-click
    :open="open"
    @open-change="open = $event.open"
  >
    <p>접수한 날부터 7일 안에 처리합니다.</p>
  </Modal>
</template>
