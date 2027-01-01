<script setup lang="ts">
import { ref } from 'vue';
import { TextInput } from '@unofficial-krds/vue';
import FormExample from './FormExample.vue';

const note = ref('');
</script>

<template>
  <FormExample>
    <TextInput
      label="신청인 이름"
      name="applicant"
      autocomplete="name"
      status="error"
      error-id="name-error"
      :icon-action="{
        label: '이름 입력 안내',
        onAction: () => {
          note = '이름 입력 안내를 열었습니다.';
        },
      }"
    />
    <p id="name-error">신청인 이름을 입력하세요.</p>
  </FormExample>
  <p role="status">{{ note }}</p>
</template>
