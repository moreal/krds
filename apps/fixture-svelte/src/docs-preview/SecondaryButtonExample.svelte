<script lang="ts">
import Button from '@unofficial-krds/svelte/button';
let count = $state(0);
</script>
<Button variant="secondary" onclick={() => count += 1}>관심 목록에 담기</Button>
<p role="status">관심 목록 {count}건</p>
