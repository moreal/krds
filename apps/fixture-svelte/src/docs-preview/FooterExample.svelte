<script lang="ts">
  import Footer from '@unofficial-krds/svelte/footer';
  import Header from '@unofficial-krds/svelte/header';
  import SkipLink from '@unofficial-krds/svelte/skip-link';
  import type { FooterProps, HeaderProps } from '@unofficial-krds/svelte';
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
  const footer: FooterProps = {
    serviceLogo: {
      src: '/krds/previews/svelte/local-assets/specimen-logo.svg',
      alt: '예제 서비스',
    },
    contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
    utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
    privacyPolicy: { href: '#local-privacy', label: '개인정보처리방침' },
    policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
    copyrightText: 'Independent local specimen',
  };
</script>

<SkipLink
  links={[{ id: 'main', label: '본문 바로가기', targetId: 'main-content' }]}
/>
<Header {...header} />
<main id="main-content" tabindex="-1">
  <h2>독립 로컬 예제</h2>
</main>
<Footer {...footer} />
