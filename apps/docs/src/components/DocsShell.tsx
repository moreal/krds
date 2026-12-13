import { createSignal, onSettled, Show } from 'solid-js';
import { SkipLink } from '@unofficial-krds/solid/skip-link';
import { Header } from '@unofficial-krds/solid/header';
import { SideNavigation } from '@unofficial-krds/solid/side-navigation';
import { Breadcrumb } from '@unofficial-krds/solid/breadcrumb';
import { InPageNavigation } from '@unofficial-krds/solid/in-page-navigation';
import { Modal } from '@unofficial-krds/solid/modal';
import { Button } from '@unofficial-krds/solid/button';
import { Link } from '@unofficial-krds/solid/link';
import { Footer } from '@unofficial-krds/solid/footer';
import type { DocPage, NavigationItem } from '../content';
import { DocArticle } from './DocArticle';
import { SearchDialog } from './SearchDialog';
import { branding } from '../branding';
import { unsectioned } from '../search';
type Panel='search'|'section'|'header'|null;
export default function DocsShell(props:{page:DocPage;navigation:NavigationItem[]}) {
 const [ready,setReady]=createSignal(false),[active,setActive]=createSignal<Panel>(null);
 const section=()=>props.navigation.find(item=>item.id===props.page.currentId||item.children?.some(child=>child.id===props.page.currentId));
 // A section with one page has nothing to list beside it, so it gets no section navigation. Home lists the sections.
 const sectionNav=()=>{const current=section();if(current&&!current.children?.length)return undefined;return {title:current?.label??'문서 안내',items:current?.children??props.navigation.map(({children,...item})=>item)};};
 // MainMenu owns ancestor/current-descendant presentation; each page keeps its real ID/href.
 const topItems=()=>props.navigation.map(item=>{if(!item.children?.length)return item;const {href,...group}=item;return group;});
 const sections=()=>props.page.headings.filter(heading=>heading.level===2||heading.level===3).map(heading=>({id:heading.id,label:heading.title}));
 function request(panel:Panel){if(panel===active())return;setActive(null);if(panel)queueMicrotask(()=>{if(panel==='search')document.getElementById('docs-search-trigger')?.focus({preventScroll:true});setActive(panel);});}
 onSettled(()=>{
  setReady(true);
  const shortcut=(event:KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'&&!event.isComposing){event.preventDefault();if(active()!=='search')request('search');}};
  const media=matchMedia('(max-width: 767px)');const resize=()=>{if(!media.matches&&(active()==='section'||active()==='header')){setActive(null);queueMicrotask(()=>document.getElementById('docs-main')?.focus({preventScroll:true}));}};
  document.addEventListener('keydown',shortcut);media.addEventListener('change',resize);
  return ()=>{document.removeEventListener('keydown',shortcut);media.removeEventListener('change',resize);};
 });
 return <div class="docs-shell" data-docs-ready={ready()?'true':'false'}>
  <SkipLink links={[{id:'main',label:'본문 바로가기',targetId:'docs-main'}]} />
  <div class="docs-header"><Header home={{href:'/krds/',label:'Unofficial KRDS 홈',logo:{src:branding.wordmark,alt:branding.alt}}} utilityItems={[]} mainNavigation={topItems()} currentId={props.page.currentId} search={ready()?{label:'문서 검색',onRequest:()=>request('search')}:undefined} searchTriggerId="docs-search-trigger" mobileTriggerId="docs-header-mobile-trigger" mobileTriggerLabel="주 메뉴" navigationLabel="주 탐색" mobileOpen={active()==='header'} onMobileOpenChange={({open})=>request(open?'header':null)} /></div>
  <aside class="docs-project-note" aria-label="프로젝트 안내">독립적으로 구현한 비공식 프로젝트입니다. 공식 KRDS 또는 정부 서비스가 아닙니다.</aside>
  <noscript><aside class="docs-project-note" aria-label="JavaScript 안내">문서 링크와 다운로드를 사용할 수 있습니다. 검색·코드 복사·상태 예시에는 JavaScript가 필요합니다.</aside></noscript>
  {/* Query container: the shell collapses by root-text-relative width, not viewport px. */}
  <div class="docs-frame"><div class="docs-layout" data-docs-section-nav={sectionNav()?'present':'absent'}>
   <Show when={sectionNav()}>{nav=><aside class="docs-sidebar" aria-label="문서 탐색"><SideNavigation title={nav().title} items={nav().items} currentId={props.page.currentId} /></aside>}</Show>
   <div class="docs-body">
    {/* The same compact home/current path is usable in SSR, no-JS and enlarged text. */}
    <Breadcrumb home={{href:'/krds/',label:'홈'}} items={props.page.breadcrumbs.filter(item=>item.id!=='home'&&item.href!==props.page.route)} currentItem={{id:props.page.currentId,label:props.page.title}} omitCurrent={props.page.sourcePath==='index.md'} maxVisible={3} />
    <Show when={sectionNav()}><div class="docs-section-control"><Button id="docs-section-trigger" variant="tertiary" disabled={!ready()} onClick={()=>request('section')}>문서 메뉴</Button></div></Show>
    <div class="docs-reading"><main id="docs-main" tabindex={-1}><DocArticle page={props.page} /><Show when={props.page.previous||props.page.next}><nav class="docs-previous-next" aria-label="이전과 다음 문서"><Show when={props.page.previous}>{previous=><Link href={previous().href} label={`이전: ${previous().label}`} />}</Show><Show when={props.page.next}>{next=><Link href={next().href} label={`다음: ${next().label}`} />}</Show></nav></Show></main><Show when={sections().length}><aside class="docs-toc" aria-label="문서 구성"><InPageNavigation sections={sections()} narrowMode="disclosure" /></aside></Show></div>
   </div>
  </div></div>
  <Footer serviceLogo={{src:branding.wordmark,alt:branding.alt}} contacts={[]} utilityLinks={[{href:'https://github.com/moreal/krds',label:'GitHub 저장소'},{href:'/krds/_legal/',label:'원본 출처와 라이선스 파일'}]} privacyPolicy={{href:'/krds/legal/',label:'출처와 권리'}} policyLinks={[]} copyrightText="Independent code © 2026 Lee Dogeon. KRDS and third-party materials retain their own terms." />
  <Show when={active()==='search'}><SearchDialog sections={[...props.navigation.map(item=>item.label),unsectioned]} onClose={()=>request(null)} /></Show>
  <Show when={sectionNav()}>{nav=><Modal id="docs-section-dialog" title="문서 메뉴" open={active()==='section'} initialFocusId="docs-section-dialog" returnFocusId="docs-section-trigger" onOpenChange={({open})=>{if(!open)request(null);}}><SideNavigation title={nav().title} items={nav().items} currentId={props.page.currentId} /></Modal>}</Show>
 </div>;
}
