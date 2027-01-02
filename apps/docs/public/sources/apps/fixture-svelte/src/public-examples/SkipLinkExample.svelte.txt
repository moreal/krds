<script lang="ts">
import PageFrame from '@unofficial-krds/svelte/page-frame';
import type { PageFrameProps } from '@unofficial-krds/svelte';
const header: PageFrameProps['header'] = {
  "home": {
    "href": "/local/home",
    "label": "예제 서비스 홈",
    "logo": {
      "src": "/local-assets/specimen-logo.svg",
      "alt": "예제 서비스 홈"
    }
  },
  "utilityItems": [],
  "mainNavigation": []
};
</script>
<section data-example="skip-link"><PageFrame governmentService={false} {header} skipLinkVisibility="visible"><h2>본문</h2></PageFrame></section>
