<script setup lang="ts">
import Switch from '@unofficial-krds/vue/switch';
</script>

<template>
  <Switch
    label="문자로 알림 받기"
    name="sms"
    help-id="sms-help"
  />
  <p id="sms-help">심사 결과가 나오면 문자를 보냅니다.</p>
</template>
