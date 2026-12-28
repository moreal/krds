<script setup lang="ts">
import { ref } from 'vue';
import { FileUpload, type FileRecord } from '@unofficial-krds/vue';

const files = ref<readonly FileRecord[]>([]);
</script>

<template>
  <FileUpload
    :files="files"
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
