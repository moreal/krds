import { createSignal, Show } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import { Checkbox } from '@unofficial-krds/solid/checkbox';
import { Modal } from '@unofficial-krds/solid/modal';

export function Consent() {
  const [required, setRequired] = createSignal(false);
  const [optional, setOptional] = createSignal(false);
  const [missing, setMissing] = createSignal(false);
  const [open, setOpen] = createSignal(false);
  const [done, setDone] = createSignal(false);

  function review() {
    setMissing(!required());
    setOpen(required());
    if (!required()) document.getElementById('required-consent')?.focus();
  }

  return (
    <div style={{ display: 'grid', gap: 'var(--krds-gap-7)' }}>
      <p>필수 안내에 동의하지 않으면 신청할 수 없습니다. 선택 안내는 동의하지 않아도 됩니다.</p>
      <div>
        <Checkbox
          id="required-consent"
          label="(필수) 개인정보 수집에 동의합니다"
          required
          checked={required()}
          onCheckedChange={({ checked }) => {
            setRequired(checked);
            setMissing(false);
          }}
          invalid={missing()}
          errorId="required-consent-error"
        />
        <Show when={missing()}><p id="required-consent-error" style={{ color: 'var(--krds-light-color-text-danger)' }}>신청하려면 필수 안내에 동의해야 합니다.</p></Show>
      </div>
      <Checkbox label="(선택) 소식을 문자로 받습니다" checked={optional()} onCheckedChange={({ checked }) => setOptional(checked)} />
      <div><Button onClick={review}>신청하기</Button></div>
      <p role="status">{done() ? '신청을 접수했습니다.' : ''}</p>
      <Modal
        title="이대로 신청할까요?"
        open={open()}
        onOpenChange={details => setOpen(details.open)}
        actions={
          <>
            <Button variant="tertiary" onClick={() => setOpen(false)}>돌아가기</Button>
            <Button
              onClick={() => {
                setOpen(false);
                setDone(true);
              }}
            >
              신청
            </Button>
          </>
        }
      >
        <p>문자 소식: {optional() ? '받음' : '받지 않음'}</p>
      </Modal>
    </div>
  );
}
