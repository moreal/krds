<script lang="ts">
  import TextInput from '@unofficial-krds/svelte/text-input';
  import FormExample from './FormExample.svelte';
  let note = $state('');
</script>

<FormExample>
  <TextInput
    label="신청인 이름"
    name="applicant"
    status="error"
    autocomplete="name"
    errorId="name-error"
    iconAction={{
      label: '이름 입력 안내',
      onAction: () => (note = '이름 입력 안내를 열었습니다.'),
    }}
  />
  <p id="name-error">신청인 이름을 입력하세요.</p>
</FormExample>
<p role="status">{note}</p>
