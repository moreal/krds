<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Modal from '@unofficial-krds/svelte/modal';
  let open = $state(false);
</script>

<Button
  id="modal-opener"
  variant="secondary"
  size="small"
  aria-haspopup="dialog"
  aria-expanded={open}
  onclick={() => (open = true)}
>
  열기
</Button>
<Modal
  title="확인"
  {open}
  returnFocusId="modal-opener"
  onOpenChange={detail => (open = detail.open)}
>
  <p>변경 내용을 확인하세요.</p>
</Modal>
