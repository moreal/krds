<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Checkbox from '@unofficial-krds/svelte/checkbox';
  import Modal from '@unofficial-krds/svelte/modal';

  let required = $state(false);
  let optional = $state(false);
  let missing = $state(false);
  let open = $state(false);
  let done = $state(false);

  function review() {
    missing = !required;
    open = required;
    if (!required) document.getElementById('required-consent')?.focus();
  }
</script>

<div style="display: grid; gap: var(--krds-gap-7)">
  <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
  <div>
    <Checkbox
      id="required-consent"
      label="(필수) 개인정보 수집에 동의합니다"
      required
      checked={required}
      onCheckedChange={({ checked }) => {
        required = checked;
        missing = false;
      }}
      invalid={missing}
      errorId="required-consent-error"
    />
    {#if missing}<p id="required-consent-error" style="color: var(--krds-light-color-text-danger)">신청하려면 필수 안내에 동의해야 합니다.</p>{/if}
  </div>
  <Checkbox label="(선택) 소식을 문자로 받습니다" checked={optional} onCheckedChange={({ checked }) => (optional = checked)} />
  <div><Button onclick={review}>신청하기</Button></div>
  <p role="status">{done ? '신청을 접수했습니다.' : ''}</p>
  <Modal title="이대로 신청할까요?" {open} onOpenChange={details => (open = details.open)}>
    <p>문자 소식: {optional ? '받음' : '받지 않음'}</p>
    {#snippet actions()}
      <Button variant="tertiary" onclick={() => (open = false)}>돌아가기</Button>
      <Button
        onclick={() => {
          open = false;
          done = true;
        }}
      >
        신청
      </Button>
    {/snippet}
  </Modal>
</div>
