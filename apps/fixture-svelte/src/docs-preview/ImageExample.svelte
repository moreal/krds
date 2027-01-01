<script lang="ts">
  import Image from '@unofficial-krds/svelte/image';
  import type { ImageProps } from '@unofficial-krds/svelte';
  const loaded: ImageProps = {
    src: '/krds/previews/svelte/local-assets/example-landscape.svg',
    alt: '산과 강이 있는 독립 예제 그림',
    width: 640,
    height: 360,
    loading: 'eager',
  };
  const failing: ImageProps = {
    src: '/krds/previews/svelte/local-assets/intentional-missing-image.svg',
    alt: '불러올 수 없는 예제 그림',
    width: 640,
    height: 360,
    loading: 'eager',
  };
</script>

<div class="preview-stack">
  <Image {...loaded} />
  <Image {...failing} />
</div>
