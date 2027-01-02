<script lang="ts">
  import Textarea from '@unofficial-krds/svelte/textarea';
</script>

<Textarea
  label="신청 사유"
  name="reason"
  rows={2}
  invalid
  errorId="reason-error"
/>
<p id="reason-error">신청 사유를 10자 이상 적으세요.</p>
