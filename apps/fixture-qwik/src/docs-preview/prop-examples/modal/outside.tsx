import { component$, useSignal } from '@builder.io/qwik';
import { Button } from '@unofficial-krds/qwik/button';
import { Modal } from '@unofficial-krds/qwik/modal';

export const Example = component$(() => {
  const open = useSignal(false);
  return (
    <>
      <Button onClick$={() => { open.value = true; }}>처리 기간 보기</Button>
      <Modal
        title="처리 기간"
        closeOnOutsideClick
        open={open.value}
        onOpenChange$={details => { open.value = details.open; }}
      >
        <p>접수한 날부터 7일 안에 처리합니다.</p>
      </Modal>
    </>
  );
});
