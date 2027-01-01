<script lang="ts">
  import Calendar from '@unofficial-krds/svelte/calendar';
  let date = $state<string | null>(null);
</script>

<Calendar
  label="방문 날짜"
  referenceDate="2024-02-15"
  value={date}
  onValueChange={d => (date = d.value as string | null)}
/>
<p role="status">선택한 날짜: {date ?? '없음'}</p>
