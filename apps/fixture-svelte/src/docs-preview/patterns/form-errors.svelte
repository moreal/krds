<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import RadioGroup from '@unofficial-krds/svelte/radio-group';
  import TextInput from '@unofficial-krds/svelte/text-input';

  const deliveryOptions = [
    { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
    { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
  ];
  let name = $state('');
  let delivery = $state<string | null>(null);
  let checked = $state(false);
  let saved = $state(false);
  const nameMissing = $derived(checked && !name.trim());
  const deliveryMissing = $derived(checked && !delivery);

  function submit(event: SubmitEvent) {
    event.preventDefault();
    const firstMissing = !name.trim() ? 'applicant' : !delivery ? 'delivery-online' : undefined;
    checked = true;
    saved = !firstMissing;
    if (firstMissing) document.getElementById(firstMissing)?.focus();
  }
</script>

<form novalidate onsubmit={submit} style="display: grid; gap: var(--krds-gap-7)">
  <div>
    <TextInput
      id="applicant"
      label="신청인 이름"
      name="applicant"
      required
      value={name}
      onValueChange={({ value }) => (name = value)}
      invalid={nameMissing}
      errorId="applicant-error"
    />
    {#if nameMissing}<p id="applicant-error" style="color: var(--krds-light-color-text-danger)">신청인 이름을 입력하세요.</p>{/if}
  </div>
  <div>
    <RadioGroup
      label="받는 방법"
      name="delivery"
      required
      options={deliveryOptions}
      value={delivery}
      onValueChange={({ value }) => (delivery = value)}
      invalid={deliveryMissing}
      errorId="delivery-error"
    />
    {#if deliveryMissing}<p id="delivery-error" style="color: var(--krds-light-color-text-danger)">받는 방법을 고르세요.</p>{/if}
  </div>
  <div><Button type="submit">신청하기</Button></div>
  <p role="status">{saved ? '신청을 접수했습니다.' : ''}</p>
</form>
