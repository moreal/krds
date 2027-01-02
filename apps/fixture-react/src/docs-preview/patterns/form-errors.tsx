import { useState, type FormEvent } from 'react';
import { Button } from '@unofficial-krds/react/button';
import { RadioGroup } from '@unofficial-krds/react/radio-group';
import { TextInput } from '@unofficial-krds/react/text-input';

const deliveryOptions = [
  { value: 'online', label: '온라인으로 받기', id: 'delivery-online' },
  { value: 'visit', label: '창구에서 받기', id: 'delivery-visit' },
];

export function FormErrors() {
  const [name, setName] = useState('');
  const [delivery, setDelivery] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [saved, setSaved] = useState(false);
  const nameMissing = checked && !name.trim();
  const deliveryMissing = checked && !delivery;

  function submit(event: FormEvent) {
    event.preventDefault();
    const firstMissing = !name.trim() ? 'applicant' : !delivery ? 'delivery-online' : undefined;
    setChecked(true);
    setSaved(!firstMissing);
    if (firstMissing) document.getElementById(firstMissing)?.focus();
  }

  return (
    <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 'var(--krds-gap-7)' }}>
      <div>
        <TextInput
          id="applicant"
          label="신청인 이름"
          name="applicant"
          required
          value={name}
          onValueChange={({ value }) => setName(value)}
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
          value={delivery}
          onValueChange={({ value }) => setDelivery(value)}
          invalid={deliveryMissing}
          errorId="delivery-error"
        />
        {deliveryMissing && <p id="delivery-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>받는 방법을 고르세요.</p>}
      </div>
      <div><Button type="submit">신청하기</Button></div>
      <p role="status">{saved ? '신청을 접수했습니다.' : ''}</p>
    </form>
  );
}
