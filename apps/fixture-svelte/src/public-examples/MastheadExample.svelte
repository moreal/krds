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
<section data-example="masthead"><p>공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.</p><PageFrame governmentService {header}><h2>본문</h2></PageFrame></section>
