<script lang="ts">
import Tag from '@unofficial-krds/svelte/tag';
let ids = $state<readonly string[]>([]);
</script>
<Tag items={[{ id: 'a', label: '서울' }, { id: 'b', label: '부산' }]} mode="toggle" selectedIds={ids} onSelectionChange={(d) => ids = d.ids} />
<p role="status">선택 지역: {ids.map((id) => id === 'a' ? '서울' : '부산').join(', ') || '없음'}</p>
