import { $, component$, useSignal } from '@builder.io/qwik';
import { Button } from '@unofficial-krds/qwik/button';
import { RadioGroup } from '@unofficial-krds/qwik/radio-group';
import { TextInput } from '@unofficial-krds/qwik/text-input';

const deliveryOptions = [
  { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
  { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
];

export const FormErrors = component$(() => {
  const name = useSignal('');
  const delivery = useSignal<string | null>(null);
  const checked = useSignal(false);
  const saved = useSignal(false);
  const nameMissing = checked.value && !name.value.trim();
  const deliveryMissing = checked.value && !delivery.value;

  const submit = $(() => {
    const firstMissing = !name.value.trim() ? 'applicant' : !delivery.value ? 'delivery-online' : undefined;
    checked.value = true;
    saved.value = !firstMissing;
    if (firstMissing) document.getElementById(firstMissing)?.focus();
  });

  return (
    <form noValidate preventdefault:submit onSubmit$={submit} style={{ display: 'grid', gap: 'var(--krds-gap-7)' }}>
      <div>
        <TextInput
          id="applicant"
          label="신청인 이름"
          name="applicant"
          required
          value={name.value}
          onValueChange$={({ value }) => { name.value = value; }}
          invalid={nameMissing}
          errorId="applicant-error"
        />
        {nameMissing && <p id="applicant-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>신청인 이름을 입력하세요.</p>}
      </div>
      <div>
        <RadioGroup
          label="받는 방법"
          name="delivery"
          required
          options={deliveryOptions}
          value={delivery.value}
          onValueChange$={({ value }) => { delivery.value = value; }}
          invalid={deliveryMissing}
          errorId="delivery-error"
        />
        {deliveryMissing && <p id="delivery-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>받는 방법을 고르세요.</p>}
      </div>
      <div><Button type="submit">신청하기</Button></div>
      <p role="status">{saved.value ? '신청을 접수했습니다.' : ''}</p>
    </form>
  );
});
