import { createSignal } from 'solid-js';
import { Calendar } from '@unofficial-krds/solid';
export function CalendarExample() {
  const [date, setDate] = createSignal<string | null>(null);
  return (
    <>
      <Calendar
        label="방문 날짜"
        referenceDate="2024-02-15"
        value={date()}
        onValueChange={({ value }) => setDate(value)}
      />
      <p role="status">선택한 날짜: {date() ?? '없음'}</p>
    </>
  );
}
