<script setup lang="ts">
import { computed, ref } from 'vue';
import Button from '@unofficial-krds/vue/button';
import RadioGroup from '@unofficial-krds/vue/radio-group';
import TextInput from '@unofficial-krds/vue/text-input';

const deliveryOptions = [
  { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
  { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
];

const name = ref('');
const delivery = ref<string | null>(null);
const checked = ref(false);
const saved = ref(false);
const nameMissing = computed(() => checked.value && !name.value.trim());
const deliveryMissing = computed(() => checked.value && !delivery.value);

function submit() {
  const firstMissing = !name.value.trim() ? 'applicant' : !delivery.value ? 'delivery-online' : undefined;
  checked.value = true;
  saved.value = !firstMissing;
  if (firstMissing) document.getElementById(firstMissing)?.focus();
}
</script>

<template>
  <form novalidate style="display: grid; gap: var(--krds-gap-7)" @submit.prevent="submit">
    <div>
      <TextInput
        id="applicant"
        label="신청인 이름"
        name="applicant"
        required
        :value="name"
        :invalid="nameMissing"
        error-id="applicant-error"
        @value-change="name = $event.value"
      />
      <p v-if="nameMissing" id="applicant-error" style="color: var(--krds-light-color-text-danger)">신청인 이름을 입력하세요.</p>
    </div>
    <div>
      <RadioGroup
        label="받는 방법"
        name="delivery"
        required
        :options="deliveryOptions"
        :value="delivery"
        :invalid="deliveryMissing"
        error-id="delivery-error"
        @value-change="delivery = $event.value"
      />
      <p v-if="deliveryMissing" id="delivery-error" style="color: var(--krds-light-color-text-danger)">받는 방법을 고르세요.</p>
    </div>
    <div><Button type="submit">신청하기</Button></div>
    <p role="status">{{ saved ? '신청을 접수했습니다.' : '' }}</p>
  </form>
</template>
