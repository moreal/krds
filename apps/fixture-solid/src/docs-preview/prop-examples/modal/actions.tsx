import { createSignal } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import { Modal } from '@unofficial-krds/solid/modal';

export function Example() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>신청 취소</Button>
      <Modal
        title="신청을 취소할까요?"
        open={open()}
        onOpenChange={details => setOpen(details.open)}
        actions={<Button onClick={() => setOpen(false)}>취소하기</Button>}
      >
        <p>취소하면 작성한 내용이 사라집니다.</p>
      </Modal>
    </>
  );
}
