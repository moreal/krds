<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Modal from '@unofficial-krds/svelte/modal';
  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>신청 취소</Button>
<Modal
  title="신청을 취소할까요?"
  {open}
  onOpenChange={details => (open = details.open)}
>
  <p>취소하면 작성한 내용이 사라집니다.</p>
  {#snippet actions()}
    <Button onclick={() => (open = false)}>취소하기</Button>
  {/snippet}
</Modal>
