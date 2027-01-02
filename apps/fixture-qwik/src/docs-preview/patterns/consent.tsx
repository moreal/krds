import { $, component$, useSignal } from '@builder.io/qwik';
import { Button } from '@unofficial-krds/qwik/button';
import { Checkbox } from '@unofficial-krds/qwik/checkbox';
import { Modal } from '@unofficial-krds/qwik/modal';

export const Consent = component$(() => {
  const required = useSignal(false);
  const optional = useSignal(false);
  const missing = useSignal(false);
  const open = useSignal(false);
  const done = useSignal(false);

  const review = $(() => {
    missing.value = !required.value;
    open.value = required.value;
    if (!required.value) document.getElementById('required-consent')?.focus();
  });

  return (
    <div style={{ display: 'grid', gap: 'var(--krds-gap-7)' }}>
      <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
      <div>
        <Checkbox
          id="required-consent"
          label="(필수) 개인정보 수집에 동의합니다"
          required
          checked={required.value}
          onCheckedChange$={({ checked }) => {
            required.value = checked;
            missing.value = false;
          }}
          invalid={missing.value}
          errorId="required-consent-error"
        />
        {missing.value && <p id="required-consent-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>신청하려면 필수 안내에 동의해야 합니다.</p>}
      </div>
      <Checkbox label="(선택) 소식을 문자로 받습니다" checked={optional.value} onCheckedChange$={({ checked }) => { optional.value = checked; }} />
      <div><Button onClick$={review}>신청하기</Button></div>
      <p role="status">{done.value ? '신청을 접수했습니다.' : ''}</p>
      <Modal
        title="이대로 신청할까요?"
        open={open.value}
        onOpenChange$={details => { open.value = details.open; }}
        actions={
          <>
            <Button variant="tertiary" onClick$={() => { open.value = false; }}>돌아가기</Button>
            <Button
              onClick$={() => {
                open.value = false;
                done.value = true;
              }}
            >
              신청
            </Button>
          </>
        }
      >
        <p>문자 소식: {optional.value ? '받음' : '받지 않음'}</p>
      </Modal>
    </div>
  );
});
