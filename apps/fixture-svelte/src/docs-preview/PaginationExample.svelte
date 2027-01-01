<script lang="ts">
  import Pagination from '@unofficial-krds/svelte/pagination';
  let page = $state(1);
</script>

<Pagination
  {page}
  pageCount={12}
  variant="number-links"
  hrefForPage={n => `#local-results-${n}`}
  onPageChange={d => (page = d.page)}
/>
