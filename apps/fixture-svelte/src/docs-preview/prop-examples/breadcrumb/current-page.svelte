<script lang="ts">
  import Breadcrumb from '@unofficial-krds/svelte/breadcrumb';
</script>

<Breadcrumb
  home={{ href: '/', label: '홈' }}
  items={[{ id: 'cert', label: '증명서', href: '/cert' }]}
  omitCurrent={false}
  currentItem={{ id: 'issue', label: '등본 발급' }}
/>
