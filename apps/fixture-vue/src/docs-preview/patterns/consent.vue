<script setup lang="ts">
import { ref } from 'vue';
import Button from '@unofficial-krds/vue/button';
import Checkbox from '@unofficial-krds/vue/checkbox';
import Modal from '@unofficial-krds/vue/modal';

const required = ref(false);
const optional = ref(false);
const missing = ref(false);
const open = ref(false);
const done = ref(false);

function changeRequired(checked: boolean) {
  required.value = checked;
  missing.value = false;
}

function review() {
  missing.value = !required.value;
  open.value = required.value;
  if (!required.value) document.getElementById('required-consent')?.focus();
}

function confirm() {
  open.value = false;
  done.value = true;
}
</script>

<template>
  <div style="display: grid; gap: var(--krds-gap-7)">
    <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
    <div>
      <Checkbox
        id="required-consent"
        label="(필수) 개인정보 수집에 동의합니다"
        required
        :checked="required"
        :invalid="missing"
        error-id="required-consent-error"
        @checked-change="changeRequired($event.checked)"
      />
      <p v-if="missing" id="required-consent-error" style="color: var(--krds-light-color-text-danger)">신청하려면 필수 안내에 동의해야 합니다.</p>
    </div>
    <Checkbox label="(선택) 소식을 문자로 받습니다" :checked="optional" @checked-change="optional = $event.checked" />
    <div><Button @click="review">신청하기</Button></div>
    <p role="status">{{ done ? '신청을 접수했습니다.' : '' }}</p>
    <Modal title="이대로 신청할까요?" :open="open" @open-change="open = $event.open">
      <p>문자 소식: {{ optional ? '받음' : '받지 않음' }}</p>
      <template #actions>
        <Button variant="tertiary" @click="open = false">돌아가기</Button>
        <Button @click="confirm">신청</Button>
      </template>
    </Modal>
  </div>
</template>
