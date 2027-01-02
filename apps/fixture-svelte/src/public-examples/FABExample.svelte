<script lang="ts">
import FAB from '@unofficial-krds/svelte/fab';
import type { FABProps } from '@unofficial-krds/svelte';
let count = $state(0);
const props: FABProps = {
  "label": "새 신청",
  "icon": "plus",
  "onAction": () => count += 1
};
</script>
<section data-example="fab"><FAB {...props}/><p role="status">새 신청 {count}건</p></section>
