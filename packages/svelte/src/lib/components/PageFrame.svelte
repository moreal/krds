<script lang="ts">
import type { Snippet } from 'svelte';
import type { PageFrameContract } from '@unofficial-krds/contracts';
import Footer from './Footer.svelte';
import Header from './Header.svelte';
import Masthead from './Masthead.svelte';
import SkipLink from './SkipLink.svelte';
let p: PageFrameContract & { beforeMain?: Snippet; children: Snippet } = $props();
const mainId = $derived(p.mainId ?? 'main-content');
</script>
<SkipLink visibility={p.skipLinkVisibility} links={[{ id: 'main', label: p.skipLinkLabel ?? '본문 바로가기', targetId: p.skipTargetId ?? mainId }, ...p.extraSkipLinks ?? []]}/>
<Masthead governmentService={p.governmentService}/>
<Header {...p.header}/>
{@render p.beforeMain?.()}
<main id={mainId} tabindex="-1">{@render p.children()}</main>
{#if p.footer}<Footer {...p.footer} institution={p.institution}/>{/if}
