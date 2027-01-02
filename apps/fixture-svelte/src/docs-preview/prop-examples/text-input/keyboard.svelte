<script lang="ts">
  import TextInput from '@unofficial-krds/svelte/text-input';
</script>

<TextInput
  label="인증번호"
  name="code"
  type="text"
  inputMode="numeric"
  autocomplete="one-time-code"
/>
