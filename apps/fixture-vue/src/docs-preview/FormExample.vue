<script setup lang="ts">
import { ref } from 'vue';
import { Button } from '@unofficial-krds/vue';

const form = ref<HTMLFormElement>();
const result = ref('');

function read() {
  result.value = JSON.stringify(Object.fromEntries(new FormData(form.value!)));
}
</script>

<template>
  <form ref="form" @submit.prevent @reset="result = ''">
    <slot />
    <output aria-label="입력 결과">{{ result }}</output>
    <div class="preview-actions">
      <Button variant="secondary" size="small" @click="read">입력 확인</Button>
      <Button type="reset" variant="tertiary" size="small">입력 초기화</Button>
    </div>
  </form>
</template>
