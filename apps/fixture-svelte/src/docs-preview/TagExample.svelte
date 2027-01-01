<script lang="ts">
  import Tag from '@unofficial-krds/svelte/tag';
  const regions = [
    { id: 'a', label: '서울' },
    { id: 'b', label: '부산' },
    { id: 'c', label: '대구' },
    { id: 'd', label: '인천' },
    { id: 'e', label: '광주' },
  ];
  let ids = $state<readonly string[]>([]);
</script>

<Tag
  items={regions}
  visibleCount={3}
  mode="toggle"
  selectedIds={ids}
  onSelectionChange={d => (ids = d.ids)}
/>
<p role="status">
  선택 지역: {regions
    .filter(({ id }) => ids.includes(id))
    .map(({ label }) => label)
    .join(', ') || '없음'}
</p>
