<script lang="ts">
import { PageFrame, SideNavigation, Link } from '@unofficial-krds/svelte';
import type { Identity, NavigationItem, LayoutView } from './types';
let { view, identity, navigation, section, logo, search, homeHref, privacyHref, helpHref, onNavigate = () => { }, onExpanded = () => { }, onMobile = () => { } }: {
    view: LayoutView;
    identity: Identity;
    navigation: readonly NavigationItem[];
    section: {
        title: string;
        body: string;
    };
    logo: {
        src: string;
        alt: string;
    };
    search: {
        label: string;
        onRequest: () => void;
    };
    homeHref: string;
    privacyHref: string;
    helpHref: string;
    onNavigate?: (id: string) => void;
    onExpanded?: (ids: readonly string[]) => void;
    onMobile?: (open: boolean) => void;
} = $props();
function navigate(e: MouseEvent) { if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
    return; const target = (e.target as Element).closest('a'); if (!target)
    return; const parsed = new URL(target.href, location.href); const id = parsed.searchParams.get('section'); if (parsed.origin === location.origin && id) {
    e.preventDefault();
    onNavigate(id);
} }
</script>
<div class="page" onclick={navigate} role="presentation"><PageFrame governmentService={false} skipTargetId="example-main-heading" header={{home:{href:homeHref,label:identity.name,logo},utilityItems:[{id:'help',label:'키보드 이용 안내',href:helpHref}],mainNavigation:navigation,currentId:view.currentId,search,navigationLabel:'주요 메뉴',mobileOpen:view.mobileOpen,mobileTriggerId:'example-layout-mobile-open',mobileTriggerLabel:'전체메뉴',onMobileOpenChange:({open})=>onMobile(open)}} footer={{serviceLogo:logo,contacts:[],utilityLinks:[{id:'accessibility',label:'키보드 이용 안내',href:helpHref}],privacyPolicy:{href:privacyHref},policyLinks:[],copyrightText:identity.copyrightText}}>{#snippet beforeMain()}<aside class="notice" aria-label="독립 예제 안내"><p>{identity.name} · {identity.notice}</p></aside><aside class="sidebar"><SideNavigation title="예제 메뉴" items={navigation} currentId={view.currentId} expandedIds={view.expandedIds} onExpandedChange={({ids})=>onExpanded(ids)}/></aside>{/snippet}<h1 id="example-main-heading" tabindex="-1">{section.title}</h1><p>{section.body}</p><p>{identity.dataNotice}</p><Link label="키보드 이용 안내" href={helpHref}/></PageFrame></div>
<style>.page{min-height:100vh;display:grid;grid-template-columns:minmax(12rem,18rem) minmax(0,1fr);grid-template-rows:auto auto 1fr auto;column-gap:2rem}.page>:global(*){grid-column:1/-1;min-width:0}.page>.notice{padding:1rem}.page>.sidebar{grid-column:1;grid-row:3;padding:1rem 0 1rem 1rem}.page>:global(main){grid-column:2;grid-row:3;padding:1rem 1rem 1rem 0}p{overflow-wrap:anywhere}@media(max-width:767px){.page{grid-template-columns:minmax(0,1fr)}.page>.sidebar{display:none}.page>:global(main){grid-column:1;padding-inline-start:1rem}}</style>
