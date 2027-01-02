<script lang="ts">
  import Checkbox from '@unofficial-krds/svelte/checkbox';
</script>

<Checkbox
  label="개인정보 수집에 동의합니다"
  name="privacy"
  invalid
  errorId="privacy-error"
/>
<p id="privacy-error">신청하려면 동의해야 합니다.</p>
