<script setup lang="ts">
import { ref } from 'vue';
import { FileUpload, type FileRecord } from '@unofficial-krds/vue';

const storedFiles = [
  {
    id: 'stored',
    name: '주민등록등본.pdf',
    size: 17408,
    downloadHref: '#local-download',
    viewHref: '#local-view',
  },
];
const files = ref<readonly FileRecord[]>([]);
</script>

<template>
  <FileUpload
    :files="files"
    :stored-files="storedFiles"
    label="첨부 서류"
    name="documents"
    multiple
    accept=".txt,.pdf"
    :max-files="3"
    :max-bytes="1048576"
    @files-change="files = $event.value"
  />
  <p role="status">선택한 파일: {{ files.map(({ file }) => file.name).join(', ') || '없음' }}</p>
</template>
