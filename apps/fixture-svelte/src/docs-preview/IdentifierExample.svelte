<script lang="ts">
  import Footer from '@unofficial-krds/svelte/footer';
  import Header from '@unofficial-krds/svelte/header';
  import Masthead from '@unofficial-krds/svelte/masthead';
  import SkipLink from '@unofficial-krds/svelte/skip-link';
  import type { FooterProps, HeaderProps, IdentifierProps } from '@unofficial-krds/svelte';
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
  const institution: IdentifierProps = {
    institutionName: '독립 예제 운영기관',
    logo: {
      src: '/krds/previews/svelte/local-assets/specimen-logo.svg',
      alt: '독립 예제 운영기관',
    },
    relationshipText: '독립 예제 운영기관이 운영하는 예제 서비스입니다.',
    theme: 'light',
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
<Footer {...footer} {institution} />
