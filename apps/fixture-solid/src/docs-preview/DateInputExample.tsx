import { createSignal } from 'solid-js';
import { DateInput } from '@unofficial-krds/solid';
export function DateInputExample() {
  const [date, setDate] = createSignal<string | null>(null);
  return (
    <>
      <DateInput
        label="방문일"
        name="visit"
        referenceDate="2024-02-15"
        value={date()}
        onValueChange={({ value }) => setDate(value)}
      />
      <p role="status">입력한 날짜: {date() ?? '없음'}</p>
    </>
  );
}
