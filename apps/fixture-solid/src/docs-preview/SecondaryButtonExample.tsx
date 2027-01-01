import { createSignal } from 'solid-js';
import { Button } from '@unofficial-krds/solid';
export function SecondaryButtonExample() {
  const [count, setCount] = createSignal(0);
  return (
    <>
      <Button variant="secondary" onClick={() => setCount(n => n + 1)}>
        관심 목록에 담기
      </Button>
      <p role="status">관심 목록 {count()}건</p>
    </>
  );
}
