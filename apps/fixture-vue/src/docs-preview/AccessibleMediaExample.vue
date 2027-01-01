<script setup lang="ts">
import { AccessibleMedia } from '@unofficial-krds/vue';
</script>

<template>
  <AccessibleMedia
    title="로컬 예제 미디어"
    :media="{
      kind: 'audio',
      src: '/krds/previews/vue/local-assets/specimen-audio.wav',
      type: 'audio/wav',
    }"
    :transcript="{
      content: '약 1초 동안 일정한 높이의 예제 신호음이 들립니다.',
    }"
  />
</template>
