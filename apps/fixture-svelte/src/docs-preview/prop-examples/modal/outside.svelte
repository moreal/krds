<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Modal from '@unofficial-krds/svelte/modal';
  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>처리 기간 보기</Button>
<Modal
  title="처리 기간"
  closeOnOutsideClick
  {open}
  onOpenChange={details => (open = details.open)}
>
  <p>접수한 날부터 7일 안에 처리합니다.</p>
</Modal>
