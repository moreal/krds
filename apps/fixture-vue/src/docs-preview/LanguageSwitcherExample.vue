<script setup lang="ts">
import { ref } from 'vue';
import { LanguageSwitcher } from '@unofficial-krds/vue';

const locale = ref('ko');
</script>

<template>
  <LanguageSwitcher
    :current-locale="locale"
    :options="[
      {
        locale: 'ko',
        nativeLabel: '한국어',
        translatedLabel: '한국어',
        href: '#local-ko',
      },
      {
        locale: 'en',
        nativeLabel: 'English',
        translatedLabel: '영어',
        href: '#local-en',
      },
    ]"
    @locale-request="locale = $event.locale"
  />
  <p :lang="locale">
    {{ locale === 'ko' ? '한국어 예제' : 'English example' }}
  </p>
</template>
