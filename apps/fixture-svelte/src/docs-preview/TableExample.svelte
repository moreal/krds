<script lang="ts">
  import Table from '@unofficial-krds/svelte/table';
  import type { TableProps } from '@unofficial-krds/svelte';
  const props: TableProps = {
    caption: '예제 신청 내역',
    columns: [
      { id: 'name', label: '신청명', kind: 'text' },
      { id: 'count', label: '수량', kind: 'number' },
    ],
    rowHeaderColumnId: 'name',
    rows: [
      { id: 'a', cells: { name: '신청 가', count: 2 } },
      { id: 'b', cells: { name: '신청 나', count: 1 } },
    ],
  };
</script>

<Table {...props} />
