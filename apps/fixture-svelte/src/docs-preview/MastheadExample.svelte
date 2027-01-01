<script lang="ts">
  import Header from '@unofficial-krds/svelte/header';
  import Masthead from '@unofficial-krds/svelte/masthead';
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

<p role="note">
  공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.
</p>
<SkipLink
  links={[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
/>
<Masthead governmentService={true} />
<Header {...header} />
<main id="main-content" tabindex="-1">
  <h2>독립 로컬 예제</h2>
</main>
