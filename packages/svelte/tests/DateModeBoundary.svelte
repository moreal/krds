<script lang="ts">
import { Calendar, DateInput } from '../src/lib/index';
let { name, props, caught }: { name: 'Calendar' | 'DateInput'; props: Record<string, unknown>; caught: unknown[] } = $props();
const Rendered = (name === 'Calendar' ? Calendar : DateInput) as typeof Calendar;
</script>
<svelte:boundary onerror={error => caught.push(error)}>
  <Rendered label="방문일" {...props}/>
  {#snippet failed(error)}<p data-testid="error">{String(error)}</p>{/snippet}
</svelte:boundary>
