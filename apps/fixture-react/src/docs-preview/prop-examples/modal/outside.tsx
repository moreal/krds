import { useState } from 'react';
import { Button } from '@unofficial-krds/react/button';
import { Modal } from '@unofficial-krds/react/modal';

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>처리 기간 보기</Button>
      <Modal
        title="처리 기간"
        closeOnOutsideClick
        open={open}
        onOpenChange={details => setOpen(details.open)}
      >
        <p>접수한 날부터 7일 안에 처리합니다.</p>
      </Modal>
    </>
  );
}
