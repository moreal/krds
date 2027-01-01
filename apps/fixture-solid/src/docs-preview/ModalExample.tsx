import { createSignal } from 'solid-js';
import { Button, Modal } from '@unofficial-krds/solid';
export function ModalExample() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button
        id="modal-opener"
        variant="secondary"
        size="small"
        aria-haspopup="dialog"
        aria-expanded={open() ? 'true' : 'false'}
        onClick={() => setOpen(true)}
      >
        열기
      </Button>
      <Modal
        title="확인"
        open={open()}
        returnFocusId="modal-opener"
        onOpenChange={({ open }) => setOpen(open)}
      >
        <p>변경 내용을 확인하세요.</p>
      </Modal>
    </>
  );
}
