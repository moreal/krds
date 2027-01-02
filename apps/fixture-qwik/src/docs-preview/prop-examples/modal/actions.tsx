import { component$, useSignal } from '@builder.io/qwik';
import { Button } from '@unofficial-krds/qwik/button';
import { Modal } from '@unofficial-krds/qwik/modal';

export const Example = component$(() => {
  const open = useSignal(false);
  return (
    <>
      <Button onClick$={() => { open.value = true; }}>신청 취소</Button>
      <Modal
        title="신청을 취소할까요?"
        open={open.value}
        onOpenChange$={details => { open.value = details.open; }}
        actions={<Button onClick$={() => { open.value = false; }}>취소하기</Button>}
      >
        <p>취소하면 작성한 내용이 사라집니다.</p>
      </Modal>
    </>
  );
});
