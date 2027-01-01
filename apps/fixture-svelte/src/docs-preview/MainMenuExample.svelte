<script lang="ts">
  import MainMenu from '@unofficial-krds/svelte/main-menu';
  import type { MainMenuProps } from '@unofficial-krds/svelte';
  const props: MainMenuProps = {
    items: [
      { id: 'home', label: '홈', href: '#local-home' },
      { id: 'support', label: '지원', href: '#local-support' },
    ],
    currentId: 'home',
    defaultExpandedId: null,
    defaultMobileOpen: false,
  };
</script>

<MainMenu {...props} />
