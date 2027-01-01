import { createEffect, createSignal, onSettled, Show } from 'solid-js';
import { SkipLink } from '@unofficial-krds/solid/skip-link';
import { Header } from '@unofficial-krds/solid/header';
import { SideNavigation } from '@unofficial-krds/solid/side-navigation';
import { Breadcrumb } from '@unofficial-krds/solid/breadcrumb';
import { Modal } from '@unofficial-krds/solid/modal';
import { Link } from '@unofficial-krds/solid/link';
import { Footer } from '@unofficial-krds/solid/footer';
import type { DocPage, NavigationItem } from '../content';
import { DocArticle } from './DocArticle';
import { PageContents } from './PageContents';
import { SearchDialog } from './SearchDialog';
import { branding } from '../branding';
import { unsectioned } from '../search';
type Panel='search'|'menu'|null;
const narrowScreen='(max-width: 767px)';
const afterFragmentScroll=(run:()=>void)=>{const nextFrame=()=>requestAnimationFrame(()=>requestAnimationFrame(run));if(document.readyState==='complete')nextFrame();else window.addEventListener('load',nextFrame,{once:true});};
export default function DocsShell(props:{page:DocPage;navigation:NavigationItem[]}) {
 const [ready,setReady]=createSignal(false),[active,setActive]=createSignal<Panel>(null),[narrow,setNarrow]=createSignal(false);
 let sidebar:HTMLElement|undefined;
 const landing=()=>props.page.sourcePath==='index.md';
 const section=()=>props.navigation.find(item=>item.id===props.page.currentId||item.children?.some(child=>child.id===props.page.currentId));
 const sectionNav=()=>{if(landing())return undefined;const current=section();if(current&&!current.children?.length)return undefined;return {title:current?.label??'문서 안내',items:current?.children??props.navigation.map(({children,...item})=>item)};};
 const withoutLandingLink=({href,...group}:NavigationItem)=>group;
 const mainNavigation=()=>props.navigation.map(item=>item.children?.length?withoutLandingLink(item):item);
 function request(panel:Panel){if(panel===active())return;setActive(null);if(panel)queueMicrotask(()=>{if(panel==='search')document.getElementById('docs-search-trigger')?.focus({preventScroll:true});setActive(panel);});}
 function centerCurrentInSidebar(){const current=sidebar?.querySelector<HTMLElement>('a[aria-current="page"]');if(sidebar&&current)sidebar.scrollTop+=current.getBoundingClientRect().top-sidebar.getBoundingClientRect().top-(sidebar.clientHeight-current.offsetHeight)/2;}
 createEffect(active,panel=>{if(panel==='menu')requestAnimationFrame(()=>document.querySelector('#docs-menu-dialog a[aria-current="page"]')?.scrollIntoView({block:'center'}));});
 onSettled(()=>{
  const media=matchMedia(narrowScreen);setNarrow(media.matches);setReady(true);afterFragmentScroll(centerCurrentInSidebar);
  const shortcut=(event:KeyboardEvent)=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'&&!event.isComposing){event.preventDefault();if(active()!=='search')request('search');}};
  const resize=()=>{setNarrow(media.matches);if(!media.matches&&active()==='menu'){setActive(null);queueMicrotask(()=>document.getElementById('docs-main')?.focus({preventScroll:true}));}};
  document.addEventListener('keydown',shortcut);media.addEventListener('change',resize);
  return ()=>{document.removeEventListener('keydown',shortcut);media.removeEventListener('change',resize);};
 });
 return <div class="docs-shell" data-docs-ready={ready()?'true':'false'}>
  <SkipLink links={[{id:'main',label:'본문 바로가기',targetId:'docs-main'}]} />
  <div class="docs-header"><Header home={{href:'/krds/',label:'Unofficial KRDS 홈',logo:{src:branding.wordmark,alt:branding.alt}}} utilityItems={[]} mainNavigation={mainNavigation()} currentId={props.page.currentId} search={ready()?{label:narrow()?'검색':'문서 검색',onRequest:()=>request('search')}:undefined} searchTriggerId="docs-search-trigger" mobileTriggerId="docs-header-mobile-trigger" mobileTriggerLabel="메뉴" navigationLabel="주 탐색" mobileOpen={false} onMobileOpenChange={()=>request('menu')} /></div>
  <aside class="docs-project-note" aria-label="프로젝트 안내"><span class="docs-project-note-detail">독립적으로 구현한 </span>비공식 프로젝트입니다. 공식 KRDS 또는 정부 서비스가 아닙니다.</aside>
  <noscript><aside class="docs-project-note" aria-label="JavaScript 안내">문서 링크와 다운로드를 사용할 수 있습니다. 검색·코드 복사·상태 예시에는 JavaScript가 필요합니다.</aside></noscript>
  <div class="docs-frame"><div class={['docs-layout',{'docs-layout-landing':landing()}]} data-docs-section-nav={sectionNav()?'present':'absent'}>
   <Show when={sectionNav()}>{nav=><aside ref={sidebar} class="docs-sidebar" aria-label="문서 탐색"><SideNavigation title={nav().title} items={nav().items} currentId={props.page.currentId} /></aside>}</Show>
   <div class="docs-body">
    <Show when={!landing()}><Breadcrumb home={{href:'/krds/',label:'홈'}} items={props.page.breadcrumbs.filter(item=>item.id!=='home'&&item.href!==props.page.route)} currentItem={{id:props.page.currentId,label:props.page.title}} omitCurrent={false} maxVisible={3} /></Show>
    <main id="docs-main" tabindex={-1}><DocArticle page={props.page} contents={landing()?undefined:<PageContents headings={props.page.headings} />} /><Show when={props.page.previous||props.page.next}><nav class="docs-previous-next" aria-label="이전과 다음 문서"><Show when={props.page.previous}>{previous=><Link href={previous().href} label={`이전: ${previous().label}`} />}</Show><Show when={props.page.next}>{next=><Link href={next().href} label={`다음: ${next().label}`} />}</Show></nav></Show></main>
   </div>
  </div></div>
  <Footer serviceLogo={{src:branding.wordmark,alt:branding.alt}} contacts={[]} utilityLinks={[{href:'https://github.com/moreal/krds',label:'GitHub 저장소'},{href:'/krds/_legal/',label:'원본 출처와 라이선스 파일'}]} privacyPolicy={{href:'/krds/legal/',label:'출처와 권리'}} policyLinks={[]} copyrightText="Independent code © 2026 Lee Dogeon. KRDS and third-party materials retain their own terms." />
  <Show when={active()==='search'}><SearchDialog sections={[...props.navigation.map(item=>item.label),unsectioned]} onClose={()=>request(null)} /></Show>
  <Modal id="docs-menu-dialog" class="docs-menu" title="메뉴" closeLabel="닫기" open={active()==='menu'} initialFocusId="docs-menu-dialog" returnFocusId="docs-header-mobile-trigger" onOpenChange={({open})=>{if(!open)request(null);}}><SideNavigation items={mainNavigation()} currentId={props.page.currentId} /></Modal>
 </div>;
}
