<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import Header from '@unofficial-krds/svelte/header';
  import SkipLink from '@unofficial-krds/svelte/skip-link';
  import type { HeaderProps } from '@unofficial-krds/svelte';
  const header: HeaderProps = {
    home: {
      href: '#local-home',
      label: '예제 서비스 홈',
      logo: {
        src: '/krds/previews/svelte/local-assets/specimen-logo.svg',
        alt: '예제 서비스 홈',
      },
    },
    utilityItems: [],
    mainNavigation: [],
  };
</script>

<SkipLink
  links={[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
/>
<Header {...header} />
<main id="main-content" tabindex="-1">
  <h2>신청 본문</h2>
  <Button variant="secondary" size="small">신청서 작성</Button>
</main>
