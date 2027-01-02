import { Errored, For, Match, Show, Switch, createMemo, createEffect, createSignal, onCleanup, onSettled, untrack, type Accessor } from 'solid-js';
import type { JSX } from '@solidjs/web';
import * as K from '@unofficial-krds/solid';
import { fullCatalogStoryCases, fullCatalogScenarios } from '@unofficial-krds/test-contracts';
const pageFrameParts = ['masthead', 'identifier', 'header', 'footer', 'skip-link'];
const governmentSpecimen = '공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.';
const serviceHeader = { home: { href: '/local/home', label: '독립 예제 홈', logo: { src: '/local-assets/service-logo.svg', alt: '독립 예제 서비스' } }, utilityItems: [], mainNavigation: [] };
const serviceFooter = { serviceLogo: { src: '/local-assets/service-logo.svg', alt: '독립 예제 서비스' }, contacts: [], utilityLinks: [], privacyPolicy: { href: '/local/privacy' }, policyLinks: [], copyrightText: '비공식 독립 로컬 예제' };
const pageFrameProps = (componentId: string, state: any, host: any, search: () => unknown) => {
  const [mainLink, ...extraSkipLinks] = state.links ?? [];
  const { institution, ...footer } = state;
  switch (componentId) {
    case 'masthead': return { governmentService: state.governmentService, header: serviceHeader };
    case 'identifier': return { governmentService: true, institution: state, header: serviceHeader, footer: serviceFooter };
    case 'header': return { governmentService: false, header: { ...state, search: { label: state.search?.label ?? '검색', onRequest: search } } };
    case 'footer': return { governmentService: Boolean(institution), institution, header: serviceHeader, footer };
    default: return { governmentService: false, header: serviceHeader, mainId: host.removeTarget ? 'page-main' : mainLink.targetId, skipTargetId: mainLink.targetId, skipLinkLabel: mainLink.label, skipLinkVisibility: state.visibility, extraSkipLinks };
  }
};
export function catalogSeed(componentId: string, caseId: string): Record<string, any> {
    const scenario = fullCatalogScenarios.find(item => item.componentId === componentId && item.caseId === caseId);
    const story = fullCatalogStoryCases.find(item => item.componentId === componentId && item.caseId === caseId) ?? fullCatalogStoryCases.find(item => item.componentId === componentId);
    if (!scenario && !story)
        throw new TypeError(`Unknown catalog case ${componentId}/${caseId}`);
    const state = { ...(scenario?.initialState ?? story!.state) } as Record<string, any>;
    const host = { ...(scenario?.host ?? story!.host) } as Record<string, any>;
    const defaults:Record<string,any>={};
    for (const [initial, committed] of [['defaultValue', 'value'], ['defaultChecked', 'checked'], ['defaultOpen', 'open'], ['defaultExpandedId', 'expandedId'], ['defaultExpandedIds', 'expandedIds'], ['defaultMobileOpen', 'mobileOpen'], ['defaultOpenIds', 'openIds'], ['defaultIndex', 'index'], ['defaultPlaying', 'playing'], ['defaultSelectedTopicId', 'selectedTopicId'], ['defaultRunning', 'running'], ['defaultActivePanel', 'activePanel'], ['defaultStepId', 'stepId'], ['defaultExpanded', 'expanded'], ['defaultPage', 'page']]) {
        if (initial in state) {
            if (['defaultValue','defaultChecked'].includes(initial)) defaults[committed]=state[initial];
            if (!(committed in state))
                state[committed] = state[initial];
            delete state[initial];
        }
    }
    if (['main-menu'].includes(componentId)) {
        state.expandedId ??= null;
        state.mobileOpen ??= false;
    }
    if (['disclosure', 'fab', 'contextual-help', 'coach-mark', 'tooltip', 'resize', 'language-switcher'].includes(componentId))
        state.open ??= false;
    if (componentId === 'carousel')
        state.playing ??= state.autoplay ?? false;
    if (componentId === 'fab')
        state.expanded ??= false;
    if (componentId === 'help-panel') {
        state.open ??= typeof matchMedia==='undefined'||!matchMedia('(max-width: 767px)').matches;
        state.selectedTopicId ??= null;
    }
    if (componentId === 'tutorial-panel') {
        state.open ??= typeof matchMedia==='undefined'||!matchMedia('(max-width: 767px)').matches;
        state.running ??= false;
        state.activePanel ??= 'tutorial';
    }
    if(componentId==='coach-mark'){state.panelOpen=host.initialPanelOpen??host.layout==='narrow-modal';state.activePanel=host.activePanel??(host.layout==='narrow-modal'?'help':'tutorial');}
    if (componentId === 'file-upload') {
        state.files = (state.files ?? []).map((record: any) => { const descriptor = host.fileFixtures?.find((item: any) => item.id === record.id || item.id === record.fileFixtureId); return record.file instanceof File ? record : { ...record, file: new File([descriptor?.contents ?? 'local specimen'], descriptor?.name ?? record.name ?? 'sample.txt', { type: descriptor?.type ?? 'text/plain' }) }; });
        if (state.fileFixtureId)
            state.files = (host.fileFixtures ?? []).filter((item: any) => item.id === state.fileFixtureId).map((item: any) => ({ id: item.id, file: new File([item.contents], item.name, { type: item.type }), status: item.status ?? 'staged' }));
    }
    return { ...state, __host: host, __defaults:defaults };
}
export interface CatalogViewProps {
    componentId: string;
    state: Accessor<Record<string, any>>;
    emit: (name: string, detail: any, patch?: Record<string, any>) => void;
    patch: (patch: Record<string, any>) => void;
}
export function CatalogView(props: CatalogViewProps) {
    const s = ()=>({...props.state(),...(props.state().__host?.testConfiguration??{})}), h = () => s().__host ?? {};
    const [configurationError,setConfigurationError]=createSignal('');
    onSettled(()=>{const listener=(event:ErrorEvent)=>{if(event.error instanceof TypeError&&String(event.error.message).startsWith('SkipLink target not found')){event.preventDefault();setConfigurationError(String(event.error));}};window.addEventListener('error',listener);return ()=>window.removeEventListener('error',listener);});
    const [receipt, setReceipt] = createSignal('');
    const [result, setResult] = createSignal('');
    const [route, setRoute] = createSignal('/local/current');
    const [confirmationOpen,setConfirmationOpen]=createSignal(false);let confirmationResolve:((accepted:boolean)=>void)|undefined;
    const requestBackConfirmation=()=>new Promise<boolean>(resolve=>{if(confirmationResolve){resolve(false);return;}confirmationResolve=resolve;setConfirmationOpen(true);});
    const settleBackConfirmation=(accepted:boolean)=>{const resolve=confirmationResolve;confirmationResolve=undefined;setConfirmationOpen(false);resolve?.(accepted);};
    onCleanup(()=>{confirmationResolve?.(false);confirmationResolve=undefined;});
    type SpeechDriver = { controller: AbortController; phase: 'playing' | 'paused' | 'disposed' };
    const [speechDriver, setSpeechDriver] = createSignal<SpeechDriver>();
    let speechHostAlive = true;
    const speech = () => { const driver = speechDriver(); return !driver || driver.controller.signal.aborted ? 'idle' : driver.phase === 'paused' ? 'paused' : 'playing'; };
    const activateSpeech = (phase: 'playing' | 'paused') => {
        let driver = speechDriver();
        if (!driver || driver.controller.signal.aborted) {
            const controller = new AbortController();
            controller.signal.addEventListener('abort', () => { if (speechDriver()?.controller !== controller) return; setSpeechDriver({ controller, phase: 'disposed' }); if (speechHostAlive) props.patch({ state: 'idle' }); }, { once: true });
            driver = { controller, phase };
        }
        setSpeechDriver({ controller: driver.controller, phase });
    };
    onSettled(() => { if (props.componentId === 'tts' && (s().state === 'playing' || s().state === 'paused')) activateSpeech(s().state); });
    createEffect(() => props.componentId === 'tts' && (h().mounted === false || s().__routeRemoved) ? speechDriver() : undefined, driver => { driver?.controller.abort(); });
    onCleanup(() => { speechHostAlive = false; speechDriver()?.controller.abort(); });
    const [summary, setSummary] = createSignal('');
    const [locale, setLocale] = createSignal('ko');
    const [menuOpen,setMenuOpen]=createSignal(false);let layout!:HTMLDivElement;onSettled(()=>{const bar=layout.querySelector<HTMLElement>('[data-krds-component="tab-bar"][data-krds-part="root"]');if(!bar)return;const previousScrollPadding=document.documentElement.style.scrollPaddingBottom;const measure=()=>{const height=bar.getBoundingClientRect().height;layout.style.setProperty('--unofficial-krds-host-navigation-height',`${height}px`);if(props.componentId==='tab-bar'){layout.style.paddingBottom=`${height+16}px`;document.documentElement.style.scrollPaddingBottom=`${height+16}px`;}};const observer=new ResizeObserver(measure);observer.observe(bar);measure();return ()=>{observer.disconnect();document.documentElement.style.scrollPaddingBottom=previousScrollPadding;};});
    const outlineSections=createMemo(()=>{const removed=props.state().__host?.removeSectionId;const filter=(items:any[]):any[]=>items.filter(item=>item.id!==removed).map(item=>({...item,children:item.children?filter(item.children):undefined}));return filter(props.state().sections??[]);});
    function OutlineBody(p:{items:any[];depth:number}){return <For each={p.items}>{item=><section id={item.id} tabindex={-1}><Show when={p.depth===0} fallback={<h3>{item.label}</h3>}><h2>{item.label}</h2></Show><p>독립 예제 {item.label}</p><button type="button">{item.label} 작업</button><div style={{height:'30rem'}}/><Show when={item.children?.length}><OutlineBody items={item.children} depth={p.depth+1}/></Show></section>}</For>;}
    const [draft, setDraft] = createSignal<string>(untrack(() => h().selection ?? 'seoul'));
    const [children,setChildren]=createSignal(untrack(() => (h().children??[]).map((child:any)=>({...child,checked:child.defaultChecked}))));
    const reset=(event:Event)=>{if(h().cancelReset){event.preventDefault();return;}setTimeout(()=>{if(event.defaultPrevented)return;setChildren((h().children??[]).map((child:any)=>({...child,checked:child.defaultChecked})));if(Object.keys(s().__defaults??{}).length)props.patch(s().__defaults);},0);};
    const groupChecked=(detail:{checked:boolean})=>{checked(detail);if(h().acceptChanges!==false){setChildren(children().map((child:any)=>child.disabled?child:{...child,checked:detail.checked}));}};
    const childSummary=()=>{const eligible=children().filter((child:any)=>!child.disabled);const selected=eligible.filter((child:any)=>child.checked).length;return {checked:eligible.length>0&&selected===eligible.length,indeterminate:selected>0&&selected<eligible.length};};
    const field = (name: string) => (detail: any) => props.emit(name, detail, detail);
    const value = (detail: any) => props.emit('valueChange', detail, { value: detail.value });
    const checked = (detail: any) => props.emit('checkedChange', detail, { checked: detail.checked });
    const open = (detail: any) => props.emit('openChange', detail, { open: detail.open });
    const stop = (detail: any) => { props.emit('stop', detail); if (h().acceptStop !== false && h().acceptChanges !== false) {
        const exposure = h().acceptPanelExposure !== false;
        props.patch({ running:false, ...(exposure&&h().acceptOpenTrue!==false?{open:true}:{}), ...(exposure&&h().acceptTutorialTab!==false?{activePanel:'tutorial'}:{}) });
    } };
    const coachOpen=(detail:{open:boolean})=>props.emit('openChange',detail,detail.open||h().acceptStop!==false?{open:detail.open}:undefined);
    const coachStop=(detail:any)=>{props.emit('stop',detail);if(h().acceptStop!==false&&h().acceptChanges!==false)props.patch({open:false,running:false,...(h().acceptOpenTrue!==false?{panelOpen:true}:{}),...(h().acceptTutorialTab!==false?{activePanel:'tutorial'}:{})});};
    function TourTargets(p:{steps:any[]}){return <For each={h().targetRemoved?[]:p.steps}>{step=><><Show when={step.requiresAction} fallback={<><label for={step.targetId}>{step.title}</label><input id={step.targetId}/></>}><button id={step.targetId} type="button" onClick={event=>{if(h().targetActionVerified)event.currentTarget.dataset.hostResult='confirmed';}}>{step.title}</button></Show><span id={`${step.targetId}-after`}/></>}</For>;}
    const verified=(detail:{targetId:string})=>h().targetActionVerified===true&&document.getElementById(detail.targetId)?.dataset.hostResult==='confirmed';
    let uploadForm: HTMLFormElement | undefined;
    onSettled(() => { const form = uploadForm; if (!form)
        return; const formdata = (event: FormDataEvent) => K.appendCommittedFiles(event.formData, String(s().name), s().files ?? [], Boolean(s().disabled)); form.addEventListener('formdata', formdata); return () => form.removeEventListener('formdata', formdata); });
    createEffect(() => props.componentId === 'language-switcher' ? s().currentLocale ?? 'ko' : undefined, lang => { if (lang !== undefined)
        document.documentElement.lang = lang; });
    const openChange = () => open;
    const request = (detail: any) => { props.emit('request', detail); if (h().acceptChanges !== false&&!s().rejectChanges) {
        const state = detail.action === 'play' || detail.action === 'resume' ? 'playing' : detail.action === 'pause' ? 'paused' : 'idle';
        if (state === 'playing' || state === 'paused') activateSpeech(state); else speechDriver()?.controller.abort();
        setSummary(detail.summary);
        props.patch({ state });
    } };
    const content = () => <Switch fallback={<p role="alert">정의되지 않은 카탈로그 항목</p>}>
 <Match when={pageFrameParts.includes(props.componentId)}><Show when={h().specimenLabel ?? (props.componentId === 'identifier' || s().institution ? governmentSpecimen : undefined)}>{note => <p>{note()}</p>}</Show><K.PageFrame {...pageFrameProps(props.componentId, s(), h(), () => props.emit('searchRequest', {})) as K.PageFrameProps}><h1>본문</h1><button type="button">본문 작업</button><For each={s().links?.slice(1)}>{link => <section id={link.targetId} tabindex={-1}><h2>{link.label}</h2></section>}</For><Show when={props.componentId === 'header'}><div style={{ height: `${h().pageHeight ?? 1200}px` }}/></Show></K.PageFrame></Match>
 <Match when={props.componentId === 'main-menu'}><K.MainMenu {...s() as any} onQueryChange={s().query!==undefined?(detail:{value:string})=>{props.emit('queryChange',detail,{query:detail.value});}:undefined} onExpandedChange={detail => props.emit('expandedChange', detail, { expandedId: detail.id })} onMobileOpenChange={detail => props.emit('mobileOpenChange', detail, { mobileOpen: detail.open })}/><Show when={h().searchResults}><section data-krds-host="menu-search-results" aria-label="메뉴 검색 결과"><For each={h().searchResults?.filter((item:any)=>!s().query||item.label.includes(s().query))}>{item=><a href={item.href}>{item.label}</a>}</For></section></Show></Match>
 <Match when={props.componentId === 'breadcrumb'}><K.Breadcrumb {...s() as any}/><h1>신청 안내</h1></Match>
 <Match when={props.componentId === 'side-navigation'}><K.SideNavigation {...s() as any} onExpandedChange={detail => props.emit('expandedChange', detail, { expandedIds: detail.ids })}/></Match>
 <Match when={props.componentId === 'in-page-navigation'}><div class="catalog-outline"><div class="catalog-outline-navigation"><K.InPageNavigation {...s() as any} sections={outlineSections()} onActiveChange={detail=>props.emit('activeChange',detail,{activeId:detail.id})}/></div><div class="catalog-outline-body"><OutlineBody items={outlineSections()} depth={0}/></div></div></Match>
 <Match when={props.componentId === 'pagination'}><Show when={s().variant==='load-more'}><ul><For each={(h().localItems??Array.from({length:s().loadMore?.total??24},(_,index)=>index+1)).slice(0,s().loadMore?.shown??10)}>{(item,index)=><li id={`result-${index()+1}`} tabindex={-1} data-krds-host={index()+1===s().__firstAdded?'first-added-result':undefined}>예제 결과 {typeof item==='object'?item.label??item.id:item}</li>}</For></ul><output data-krds-host="shown-count">{s().loadMore?.shown??10}</output></Show><K.Pagination {...s() as any} hrefForPage={page => String(s().hrefTemplate ?? '/local/results?page={page}').replace('{page}', String(page))} onPageChange={s().variant === 'direct-page' ? detail => props.emit('pageChange', detail, { page: detail.page }) : undefined} loadMore={s().variant === 'load-more' ? { ...s().loadMore, shown:s().loadMore?.shown??10,total:s().loadMore?.total??24,pending:!!s().loadMore?.pending,onLoadMore:()=>{props.emit('loadMore',{});if(h().loadMoreSucceeds===false||h().loadResult==='error')return;const before=s().loadMore?.shown??10;const shown=Math.min(s().loadMore?.total??24,before+(h().appendCount??10));props.patch({loadMore:{...s().loadMore,shown,firstNewItemId:`result-${before+1}`},__firstAdded:before+1});}} : undefined}/></Match>
 <Match when={props.componentId === 'structured-list'}><K.StructuredList {...s() as any} toolbar={h().toolbar ?? s().toolbar} onToolbarAction={detail => { props.emit('toolbarAction', detail); props.patch({ items: [...s().items].reverse() }); }} selection={s().selection ? { ids: s().selection.ids ?? [], onChange: detail => props.emit('selectionChange', detail, { selection: { ...s().selection, ids: detail.ids } }) } : undefined} sort={s().sort ? { ...s().sort, onChange: (detail: any) => { props.emit('sortChange', detail, { sort: detail, items: [...s().items].reverse() }); } } : undefined} itemActions={h().itemActions ? item => <><button type="button" onClick={() => setResult(`${item.title} 공유됨`)}>공유</button><button type="button" onClick={() => setResult(`${item.title} 저장됨`)}>저장</button></> : undefined}/><p role="status">{result()}</p></Match>
 <Match when={props.componentId === 'critical-alert'}><K.CriticalAlert {...s() as any}/></Match>
 <Match when={props.componentId === 'disclosure'}><K.Disclosure {...s() as any} onOpenChange={open}>{s().content}<Show when={h().contentLink}><a href={h().contentLink?.href}>{h().contentLink?.label}</a></Show></K.Disclosure></Match>
 <Match when={props.componentId === 'badge'}><K.Badge {...s() as any}/><For each={h().samples??[]}>{sample=><K.Badge {...s() as any} {...sample}/>}</For></Match>
 <Match when={props.componentId === 'accordion'}><K.Accordion {...s() as any} contentById={Object.fromEntries(s().items.map((item:any)=>[item.id,<><p>{Array.from({length:h().repeatContent??1},()=>item.content).join(' ')}</p><Show when={h().panelLink}><a href={h().panelLink?.href}>{h().panelLink?.label}</a></Show></>]))} onOpenChange={detail => props.emit('openChange', detail, { openIds: detail.ids })}/></Match>
 <Match when={props.componentId === 'image'}><Show when={h().imageLink} fallback={<K.Image {...s() as any}/>}><a href={h().imageLink?.href} aria-label={h().imageLink?.label}><K.Image {...s() as any} decorative={true}/></a></Show><Show when={h().descriptionText}><p id={s().descriptionId}>{h().descriptionText}</p></Show></Match>
 <Match when={props.componentId === 'carousel'}><K.Carousel {...s() as any} onIndexChange={detail => props.emit('indexChange', detail, { index: detail.index })} onPlayingChange={detail => props.emit('playingChange', detail, { playing: detail.playing })}/></Match>
 <Match when={props.componentId === 'table'}><K.Table {...s() as any} onSortChange={s().sort || h().sortable ? detail => props.emit('sortChange', detail, { sort: detail, rows: [...s().rows].reverse() }) : undefined}/></Match>
 <Match when={props.componentId === 'text-list'}><K.TextList {...s() as any}/></Match>
 <Match when={props.componentId === 'favicon'}><K.Favicon {...s() as any}/><h2>로컬 파비콘 미리보기</h2><p>로컬 파비콘: 브라우저 head에 등록된 아이콘입니다.</p><img src={s().light.href} alt="독립 예제 파비콘 미리보기" width="48" height="48"/></Match>
 <Match when={props.componentId === 'link'}><K.Link {...s() as any}/></Match>
 <Match when={props.componentId === 'fab'}><K.FAB {...s() as any} actions={s().actions?.map((action: any) => ({ ...action, onAction: () => { setResult(action.label); props.emit('action', { id: action.id }); } }))} onAction={() => { setResult('새 신청 시작'); props.emit('action', {}); }} onExpandedChange={detail => props.emit('expandedChange', detail, { expanded: detail.expanded })}/><output data-krds-host="result">{result()}</output></Match>
 <Match when={props.componentId === 'radio-group'}><form onReset={reset}><K.RadioGroup {...s() as any} onValueChange={value}/><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'checkbox'}><form onReset={reset}><K.Checkbox {...s() as any} checked={children().length?childSummary().checked:s().checked} indeterminate={children().length?childSummary().indeterminate:s().indeterminate} onCheckedChange={children().length?groupChecked:checked}/><For each={children()}>{(child,index)=><label><input id={child.id} type="checkbox" disabled={child.disabled} checked={child.checked} onChange={event=>setChildren(children().map((item:any,i:number)=>i===index()?{...item,checked:event.currentTarget.checked}:item))}/>{child.id} 항목</label>}</For><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'tag'}><K.Tag {...s() as any} appliedBarId={h().appliedBarId??s().appliedBarId} onSelectionChange={(detail: { ids: readonly string[] }) => props.emit('selectionChange', detail, { selectedIds: detail.ids })} onRemove={(detail: { id: string }) => props.emit('remove', detail, { items: s().items.filter((item: any) => item.id !== detail.id) })} onAdd={(detail: { id: string }) => props.emit('add', detail, { selectedIds: [...(s().selectedIds ?? []), detail.id] })} onClear={() => props.emit('clear', {}, { items: [] })}/><div id={h().appliedBarId ?? 'applied-filters'} tabindex={-1}>적용 필터 <For each={s().selectedIds ?? []}>{id => <span>{s().items.find((item: any) => item.id === id)?.label}</span>}</For></div><p data-krds-host="filtered-results">{(s().selectedIds ?? []).map((id: string) => s().items.find((item: any) => item.id === id)?.label).join(', ') || '전체 결과'}</p><button id="add-filter" type="button">필터 추가</button></Match>
 <Match when={props.componentId === 'switch'}><form onReset={reset}><K.Switch {...s() as any} helpId="switch-help" onCheckedChange={checked}/><p id="switch-help">{h().helpText ?? '로컬 알림 설정'}</p><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'step-indicator'}><K.StepIndicator {...s() as any} onStepRequest={detail=>props.emit('stepRequest',detail)}/><Show when={h().skipDestination}><button type="button" data-krds-host="skip-action" onClick={()=>{props.emit('stepRequest',{id:'skip'});setRoute(h().skipDestination);}}>선택 단계 건너뛰기</button><p data-krds-host="route">{route()}</p></Show></Match>
 <Match when={props.componentId === 'spinner'}><K.Spinner {...s() as any}/></Match>
 <Match when={props.componentId === 'help-panel'}><K.HelpPanel {...s() as any} openerId={h().panelOpenerId} showOpener={!h().removePanelOpener} showTopicTriggers={!h().removeTopicTrigger} onOpenChange={open} onTopicChange={detail => props.emit('topicChange', detail, { selectedTopicId: detail.id })}/></Match>
 <Match when={props.componentId==='tutorial-panel'}><K.TutorialPanel {...s() as any} startActionVisible={h().startActionPresent!==false} onStart={detail=>{props.emit('start',detail);if(h().acceptStart!==false&&h().acceptChanges!==false)props.patch({running:true,activeTaskId:detail.taskId,activeStepId:detail.stepId});}} helpContent={h().layout==='narrow-modal'?<TourTargets steps={s().tasks?.find((task:any)=>task.id===s().activeTaskId)?.steps??[]}/>:undefined} onOpenChange={open} onActivePanelChange={detail=>props.emit('activePanelChange',detail,{activePanel:detail.value})} onTaskChange={detail=>props.emit('taskChange',detail,{activeTaskId:detail.id})} onStepChange={detail=>props.emit('stepChange',detail,{activeStepId:detail.id})} onStop={stop}><Show when={s().running}><K.CoachMark onTargetAction={verified} onStop={stop} onStepChange={detail=>props.emit('stepChange',detail,{activeStepId:detail.id})} open={Boolean(s().running)} steps={(s().tasks?.find((task:any)=>task.id===s().activeTaskId)?.steps??[]).map((step:any)=>({...step,insertionBoundaryId:`${step.targetId}-after`}))} stepId={s().activeStepId} startActionId={s().startActionId} fallbackFocusId={s().fallbackFocusId}/></Show></K.TutorialPanel><Show when={h().layout!=='narrow-modal'}><TourTargets steps={s().tasks?.find((task:any)=>task.id===s().activeTaskId)?.steps??[]}/></Show></Match>
 <Match when={props.componentId === 'contextual-help'}><Show when={!h().removeTrigger}><K.ContextualHelp {...s() as any} onOpenChange={open}><Show when={h().relatedLink}><a href={h().relatedLink?.href}>{h().relatedLink?.label}</a></Show></K.ContextualHelp></Show></Match>
 <Match when={props.componentId==='coach-mark'}><Show when={!s().panelOpen&&!h().linkedTutorial&&h().startActionPresent!==false}><button id={s().startActionId} type="button" onClick={()=>open({open:true})}>따라하기 시작</button></Show><Show when={h().linkedTutorial} fallback={<K.CoachMark {...s() as any} onTargetAction={verified} onOpenChange={coachOpen} onStepChange={detail=>props.emit('stepChange',detail,{stepId:detail.id})}/>}><K.TutorialPanel tasks={[{id:'local-tour',title:'로컬 따라하기',steps:s().steps}]} activeTaskId="local-tour" activeStepId={s().stepId} open={Boolean(s().panelOpen)} activePanel={s().activePanel??'tutorial'} running={Boolean(s().open)} startActionVisible={h().startActionPresent!==false} startActionId={s().startActionId} fallbackFocusId={s().fallbackFocusId} helpContent={h().layout==='narrow-modal'?<TourTargets steps={s().steps}/>:undefined} onOpenChange={detail=>props.emit('panelOpenChange',detail,{panelOpen:detail.open})} onActivePanelChange={detail=>props.emit('activePanelChange',detail,{activePanel:detail.value})} onTaskChange={detail=>props.emit('taskChange',detail)} onStepChange={detail=>props.emit('stepChange',detail,{stepId:detail.id})} onStop={coachStop}><K.CoachMark {...s() as any} onTargetAction={verified} onOpenChange={coachOpen} onStepChange={detail=>props.emit('stepChange',detail,{stepId:detail.id})}/></K.TutorialPanel></Show><Show when={h().layout!=='narrow-modal'||!h().linkedTutorial}><TourTargets steps={s().steps}/></Show></Match>
 <Match when={props.componentId === 'tooltip'}><Show when={!h().removeTrigger}><button type="button">이전 작업</button><K.Tooltip {...s() as any} onOpenChange={open}/><button type="button" id="tooltip-next">다음 작업</button></Show></Match>
 <Match when={props.componentId === 'tts'}><Show when={h().mounted!==false&&!s().__routeRemoved}><K.TTS {...s() as any} onRequest={request}/></Show><p data-krds-host="speech-state">{speech()}</p><p data-krds-host="speech-driver-active">{String(Boolean(speechDriver() && !speechDriver()!.controller.signal.aborted))}</p><p data-krds-host="speech-driver-lifecycle">{speechDriver()?.phase ?? 'idle'}</p><p data-krds-host="speech-summary">{summary()}</p></Match>
 <Match when={props.componentId === 'textarea'}><form onReset={reset}><K.Textarea {...s() as any} helpId={s().helpId??'textarea-help'} onValueChange={value}/><p id={s().helpId ?? 'textarea-help'}>{h().helpText}</p><Show when={s().invalid}><p id={s().errorId ?? 'textarea-error'}>{h().errorText}</p></Show><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'text-input'}><form onReset={reset}><K.TextInput {...s() as any} invalid={s().invalid ?? s().status === 'error'} onValueChange={value} iconAction={s().iconAction ? { label: s().iconAction.label, onAction: () => props.emit('iconAction', {}) } : undefined}/><Show when={s().errorId}><p id={s().errorId}>{h().errorText}</p></Show><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'file-upload'}><form ref={uploadForm} onReset={event => { if (h().cancelReset)
        event.preventDefault();
    else if (h().hostResetClears)
        queueMicrotask(() => props.patch({ files: [] })); }} onSubmit={event => { event.preventDefault(); const data = K.appendCommittedFiles(new FormData(event.currentTarget), s().name, s().files, !!s().disabled); setReceipt(data.getAll(s().name).map(file => file instanceof File ? `${file.name} ${file.size} ${file.type}` : String(file)).join('; ')); props.patch({ files: s().files.map((record: any) => ({ ...record, status: 'success', progress: 100 })) }); }}><K.FileUpload {...s() as any} variant={h().pickerPresentation === 'button' ? 'button' : 'dropzone'} onFilesChange={detail => props.emit('filesChange', detail, { files: detail.value })} onFilesRejected={detail => props.emit('filesRejected', detail)}/><button type="submit">제출</button><button type="reset">초기화</button></form><output data-krds-host="upload-receipt">{receipt()}</output></Match>
 <Match when={props.componentId === 'language-switcher'}><K.LanguageSwitcher {...s() as any} onOpenChange={open} onLocaleRequest={detail => { props.emit('localeRequest', detail, { currentLocale: detail.locale }); if(h().acceptChanges!==false&&!s().rejectChanges)setLocale(detail.locale); }}/><p data-krds-host="locale-content" lang={s().currentLocale}>{s().currentLocale === 'en' ? 'English local service' : '한국어 로컬 서비스'}</p></Match>
 <Match when={props.componentId === 'resize'}><Show when={h().mounted!==false&&!s().__routeRemoved}><K.Resize {...s() as any} onValueChange={value} onOpenChange={open}/></Show><section data-krds-host="resize-content" style={{ 'font-size': `${h().mounted===false||s().__routeRemoved?16:16*(s().levels??[]).find((level:any)=>level.id===s().value)?.percent/100||16}px` }}>화면 크기 예제 텍스트</section></Match>
 <Match when={props.componentId === 'accessible-media'}><K.AccessibleMedia {...s() as any}/><p>대본·자막의 정확성과 동기화는 콘텐츠 제작자가 검토해야 합니다.</p></Match>
 <Match when={props.componentId === 'visually-hidden'}><K.VisuallyHidden {...s() as any} control={(attributes:JSX.InputHTMLAttributes<HTMLInputElement>)=><input {...attributes} type="checkbox" aria-label="동의"/>} surrogate={<span>동의</span>}>{s().variant === 'interactive-overlay' ? <input type="checkbox" aria-label="동의"/> : undefined}</K.VisuallyHidden><button aria-describedby={s().id} type="button">{h().visibleControlLabel ?? '신청 제출'}</button></Match>
 <Match when={props.componentId === 'range-slider'}><form onReset={reset}><K.RangeSlider {...s() as any} onValueChange={value}/><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'back-button'}><K.BackButton {...s() as any} requestConfirmation={s().dirty?requestBackConfirmation:undefined} onBackRequest={detail=>{props.emit('backRequest',detail);setRoute(h().history?.at(-2)??s().fallbackHref??'/local/parent');}}/><p data-krds-host="route">{route()}</p><label>미저장 메모<input data-krds-host="dirty-input" value="수정 중"/></label><button type="button" onClick={async()=>{const accepted=s().dirty?await requestBackConfirmation():true;if(accepted)setRoute(h().history?.at(-2)??s().fallbackHref??'/local/parent');}}>브라우저 뒤로가기 모의</button><K.Modal title={h().confirmationDialog?.title??'작성 중인 내용이 있습니다'} description={h().confirmationDialog?.description??'이전 화면으로 이동하면 입력 내용이 사라질 수 있습니다.'} open={confirmationOpen()} onOpenChange={({open})=>{if(!open)settleBackConfirmation(false);}} showCloseButton={false} actions={<><button type="button" onClick={()=>settleBackConfirmation(false)}>{h().confirmationDialog?.cancelLabel??'취소'}</button><button type="button" onClick={()=>settleBackConfirmation(true)}>{h().confirmationDialog?.confirmLabel??'확인'}</button></>}/></Match>
 <Match when={props.componentId === 'bottom-sheet'}><button id={h().openerId ?? 'sheet-opener'} type="button" onClick={() => open({ open: true })}>지역 선택 열기</button><K.BottomSheet {...s() as any} returnFocusId={h().openerId ?? 'sheet-opener'} onOpenChange={open} onCancel={() => setDraft(h().selection ?? 'seoul')}><fieldset><legend>지역</legend><label><input type="radio" name="sheet-region" value="seoul" checked={draft()==='seoul'} onChange={()=>setDraft('seoul')}/>서울</label><label><input type="radio" name="sheet-region" value="busan" checked={draft()==='busan'} onChange={()=>setDraft('busan')}/>부산</label></fieldset><button type="button" onClick={() => { setResult(draft()); open({ open: false, reason: 'close' }); }}>선택 완료</button></K.BottomSheet><output data-krds-host="committed-selection">{result()||h().selection}</output></Match>
 <Match when={props.componentId === 'quantity-toggle'}><form onReset={reset}><K.QuantityToggle {...s() as any} onValueChange={value}/><button type="reset">초기화</button></form></Match>
 <Match when={props.componentId === 'toast'}><button type="button" onClick={() => { const message = h().actionMessage ?? s().message; setResult(message?.text ?? '신청이 저장되었습니다.'); props.patch({ message }); }}>신청 저장</button><button type="button" onClick={()=>{const node=document.getElementById(h().persistentResult?.id??'saved-result');if(node){node.tabIndex=-1;node.focus();}}}>{h().persistentResult?.discoverableLabel??'처리 결과 확인'}</button><p id={h().persistentResult?.id ?? s().message?.persistentResultId ?? 'saved-result'} data-krds-host="result">{result() || h().persistentResult?.text || s().message?.text}</p><Show when={h().mounted!==false&&!s().__routeRemoved}><K.Toast {...s() as any} onDismiss={detail => { props.emit('dismiss', detail); if (h().acceptDismissal !== false)
        props.patch({ message: null }); }}/></Show></Match>
 <Match when={props.componentId === 'snackbar'}><button id="after-notification" type="button">다음 작업</button><Show when={h().mounted!==false&&!s().__routeRemoved}><K.Snackbar {...s() as any} fallbackFocusId="after-notification" onDismiss={detail => { props.emit('dismiss', detail); if (h().acceptDismissal !== false)
        props.patch({ message: null }); }} onAction={detail => { props.emit('action', detail); setResult('실행 취소 완료'); }}/></Show><p data-krds-host="result">{result()}</p></Match>
 <Match when={props.componentId === 'tab-bar'}><div style={{height:'140rem'}}>주요 화면을 탐색하세요.</div><button type="button" data-krds-host="last-content-action" style={{'margin-bottom':'12rem','scroll-margin-bottom':'calc(var(--unofficial-krds-host-navigation-height, 8rem) + 2rem)'}}>마지막 본문 작업</button><K.TabBar {...s() as any} menuAction={s().menuAction?{label:s().menuAction.label??'전체메뉴',onRequest:()=>setMenuOpen(true)}:undefined}/><K.Modal title="전체메뉴" open={menuOpen()} onOpenChange={({open})=>setMenuOpen(open)}><ul><For each={s().items}>{item=><li><a href={item.href}>{item.label}</a></li>}</For></ul></K.Modal></Match>
 </Switch>;
    return <div ref={layout} data-krds-host={['fab','toast','snackbar','tab-bar'].includes(props.componentId)?'bottom-layout':props.componentId==='footer'?'short-page':undefined} style={props.componentId==='footer'?{display:'flex','flex-direction':'column','min-height':'100dvh'}:undefined}><Show when={props.componentId==='footer'||!pageFrameParts.includes(props.componentId)}><button type="button" data-krds-host="outside-action" id="outside-action" onClick={()=>setResult('외부 작업 완료')}>외부 작업</button></Show><Show when={(['resize','tts','toast','snackbar','favicon'].includes(props.componentId)||(h().mounted!==false&&!s().__routeRemoved))}><Errored fallback={error=><p role="alert" data-krds-host="configuration-error">{String(error())}</p>}>{content()}</Errored></Show><Show when={['fab','toast','snackbar'].includes(props.componentId)}><K.TabBar currentId="home" items={[{id:'home',label:'홈',href:'/local/home',icon:'⌂'},{id:'apply',label:'신청',href:'/local/apply',icon:'+'},{id:'profile',label:'내 정보',href:'/local/profile',icon:'○'}]}/></Show><Show when={props.componentId!=='footer'&&pageFrameParts.includes(props.componentId)}><button type="button" data-krds-host="outside-action" id="outside-action" onClick={()=>setResult('외부 작업 완료')}>외부 작업</button></Show><Show when={configurationError()}><p data-krds-host="configuration-error" role="alert">{configurationError()}</p></Show><Show when={s().fallbackFocusId}><button id={s().fallbackFocusId} type="button">다음 작업</button></Show></div>;
}
