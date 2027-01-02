<script lang="ts">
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
  const footer = {
    serviceLogo: {
      src: '/krds/previews/svelte/local-assets/specimen-logo.svg',
      alt: '예제 서비스',
    },
    contacts: [{ label: '예제 문의', text: '로컬 예제 연락처' }],
    utilityLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
    privacyPolicy: { href: '#local-privacy' },
    policyLinks: [{ id: 'policy', label: '이용약관', href: '#local-policy' }],
    copyrightText: 'Independent local specimen',
  };
</script>

<PageFrame governmentService={false} {header} {footer}>
  <h2>독립 로컬 예제</h2>
</PageFrame>
