<script lang="ts">
  import Button from '@unofficial-krds/svelte/button';
  import PageFrame from '@unofficial-krds/svelte/page-frame';
  const header = {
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

<PageFrame governmentService={false} {header}>
  <h2>신청 본문</h2>
  <Button variant="secondary" size="small">신청서 작성</Button>
</PageFrame>
