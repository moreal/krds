<script lang="ts">
  import DateInput from '@unofficial-krds/svelte/date-input';
  let date = $state<string | null>(null);
</script>

<DateInput
  label="방문일"
  name="visit"
  referenceDate="2024-02-15"
  value={date}
  onValueChange={d => (date = d.value as string | null)}
/>
<p role="status">입력한 날짜: {date ?? '없음'}</p>
