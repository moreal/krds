<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import type { Snippet } from 'svelte';
  let { children }: { children: Snippet } = $props();
  let form: HTMLFormElement;
  let result = $state('');
</script>

<form
  bind:this={form}
  onsubmit={event => event.preventDefault()}
  onreset={() => (result = '')}
>
  {@render children()}
  <output aria-label="입력 결과">{result}</output>
  <div class="preview-actions">
    <Button
      variant="secondary"
      size="small"
      onclick={() =>
        (result = JSON.stringify(Object.fromEntries(new FormData(form))))}
    >
      입력 확인
    </Button>
    <Button type="reset" variant="tertiary" size="small">입력 초기화</Button>
  </div>
</form>
