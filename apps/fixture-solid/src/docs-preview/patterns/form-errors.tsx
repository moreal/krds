import { createSignal, Show } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import { RadioGroup } from '@unofficial-krds/solid/radio-group';
import { TextInput } from '@unofficial-krds/solid/text-input';

const deliveryOptions = [
  { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
  { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
];

export function FormErrors() {
  const [name, setName] = createSignal('');
  const [delivery, setDelivery] = createSignal<string | null>(null);
  const [checked, setChecked] = createSignal(false);
  const [saved, setSaved] = createSignal(false);
  const nameMissing = () => checked() && !name().trim();
  const deliveryMissing = () => checked() && !delivery();

  function submit(event: SubmitEvent) {
    event.preventDefault();
    const firstMissing = !name().trim() ? 'applicant' : !delivery() ? 'delivery-online' : undefined;
    setChecked(true);
    setSaved(!firstMissing);
    if (firstMissing) document.getElementById(firstMissing)?.focus();
  }

  return (
    <form novalidate onSubmit={submit} style={{ display: 'grid', gap: 'var(--krds-gap-7)' }}>
      <div>
        <TextInput
          id="applicant"
          label="신청인 이름"
          name="applicant"
          required
          value={name()}
          onValueChange={({ value }) => setName(value)}
          invalid={nameMissing()}
          errorId="applicant-error"
        />
        <Show when={nameMissing()}><p id="applicant-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>신청인 이름을 입력하세요.</p></Show>
      </div>
      <div>
        <RadioGroup
          label="받는 방법"
          name="delivery"
          required
          options={deliveryOptions}
          value={delivery()}
          onValueChange={({ value }) => setDelivery(value)}
          invalid={deliveryMissing()}
          errorId="delivery-error"
        />
        <Show when={deliveryMissing()}><p id="delivery-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>받는 방법을 고르세요.</p></Show>
      </div>
      <div><Button type="submit">신청하기</Button></div>
      <p role="status">{saved() ? '신청을 접수했습니다.' : ''}</p>
    </form>
  );
}
