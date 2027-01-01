<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Resize from '@unofficial-krds/svelte/resize';
  let value = $state('100');
</script>

<Resize {value} onValueChange={d => (value = d.value)} />
<section style:font-size={`${value}%`}>
  확대된 예제 내용과 <Button variant="secondary" size="small">작업</Button>
</section>
