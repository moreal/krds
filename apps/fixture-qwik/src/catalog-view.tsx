import './catalog.css';
import { $,component$,useSignal,useComputed$,useVisibleTask$,useTask$,useErrorBoundary,Slot,noSerialize,type NoSerialize,type QRL } from '@builder.io/qwik';
import * as K from "@unofficial-krds/qwik";
import { fullCatalogStoryCases, fullCatalogScenarios } from '@unofficial-krds/test-contracts';
const defaultPairs=[['defaultValue','value'],['defaultChecked','checked'],['defaultOpen','open'],['defaultExpandedId','expandedId'],['defaultExpandedIds','expandedIds'],['defaultMobileOpen','mobileOpen'],['defaultOpenIds','openIds'],['defaultIndex','index'],['defaultPlaying','playing'],['defaultSelectedTopicId','selectedTopicId'],['defaultRunning','running'],['defaultActivePanel','activePanel'],['defaultStepId','stepId'],['defaultExpanded','expanded'],['defaultPage','page']]as const;
const observedKeys=new Set([...defaultPairs.map(pair=>pair[1]),'query']);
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
export function catalogHostPatch(state:Record<string,any>,next:Record<string,any>){const patch:Record<string,any>={},observed={...state.__observed,...next.__observed};for(const[key,value]of Object.entries(next)){if(key==='__observed')continue;if(observedKeys.has(key)&&state[key]===undefined)observed[key]=value;else patch[key]=value;}return{...patch,__observed:observed};}
export function catalogPublicProps(state:Record<string,any>){return{...Object.fromEntries(Object.entries(state).filter(([key])=>!key.startsWith('__'))),...(state.__host?.testConfiguration??{})};}
export function catalogObservedState(state:Record<string,any>,componentId:string){const defaults:Record<string,any>={open:['help-panel','tutorial-panel'].includes(componentId),expandedId:null,expandedIds:[],mobileOpen:false,index:0,playing:state.autoplay??false,selectedTopicId:null,running:false,activePanel:'tutorial',expanded:false,page:1,query:''};for(const[initial,committed]of defaultPairs)if(state[initial]!==undefined)defaults[committed]=state[initial];return{...defaults,...state,...state.__observed,...(state.__host?.testConfiguration??{})};}
export function catalogSeed(componentId: string, caseId: string): Record<string, any> {
    const scenario = fullCatalogScenarios.find(item => item.componentId === componentId && item.caseId === caseId);
    const story = fullCatalogStoryCases.find(item => item.componentId === componentId && item.caseId === caseId) ?? fullCatalogStoryCases.find(item => item.componentId === componentId);
    if (!scenario && !story)
        throw new TypeError(`Unknown catalog case ${componentId}/${caseId}`);
    const state = { ...(scenario?.initialState ?? story!.state) } as Record<string, any>;
    const host = { ...(scenario?.host ?? story!.host) } as Record<string, any>;
    if (componentId === 'coach-mark' && host.linkedTutorial) {
        state.panelOpen = host.initialPanelOpen ?? host.layout === 'narrow-modal';
        state.activePanel = host.activePanel ?? (host.layout === 'narrow-modal' ? 'help' : 'tutorial');
    }
    if (componentId === 'file-upload') {
        state.files = (state.files ?? []).map((record: any) => { const descriptor = host.fileFixtures?.find((item: any) => item.id === record.id || item.id === record.fileFixtureId); return record.file instanceof File ? record : { ...record, file: noSerialize(new File([descriptor?.contents ?? 'local specimen'], descriptor?.name ?? record.name ?? 'sample.txt', { type: descriptor?.type ?? 'text/plain' })) }; });
        if (state.fileFixtureId)
            state.files = (host.fileFixtures ?? []).filter((item: any) => item.id === state.fileFixtureId).map((item: any) => ({ id: item.id, file: noSerialize(new File([item.contents], item.name, { type: item.type })), status: item.status ?? 'staged' }));
    }
    return { ...state, __host: host, __observed: {} };
}
export interface CatalogViewProps {
    componentId: string;
    state: Record<string, any>;
    emit: QRL<(name: string, detail: any, patch?: Record<string, any>) => void>;
    patch: QRL<(patch: Record<string, any>) => void>;
}
    const OutlineBody = component$((p: {
        items: any[];
        depth: number;
    }) => { return (p.items ?? []).map((item:any) => <section id={item.id} tabIndex={-1}>{p.depth === 0 ? <h2>{item.label}</h2> : <h3>{item.label}</h3>}<p>독립 예제 {item.label}</p><button type="button">{item.label} 작업</button><div style={{ height: '30rem' }}/>{item.children?.length ? <OutlineBody items={item.children} depth={p.depth + 1}/> : null}</section>); });
const CatalogBoundary=component$<{resetKey:string}>(p=>{const boundary=useErrorBoundary();useTask$(({track})=>{track(()=>p.resetKey);boundary.error=undefined;});return boundary.error?<p role="alert" data-krds-host="configuration-error">{String(boundary.error)}</p>:<Slot/>;});
export const CatalogView = component$<CatalogViewProps>(props => {
    const backConfirmationOpen=useSignal(false),backConfirmationAnswer=useSignal<NoSerialize<(accepted:boolean)=>void>>();
    const requestBackConfirmation=$(()=>new Promise<boolean>(resolve=>{if(backConfirmationAnswer.value){resolve(false);return;}backConfirmationAnswer.value=noSerialize(resolve);backConfirmationOpen.value=true;}));
    const settleBackConfirmation=$((accepted:boolean)=>{const answer=backConfirmationAnswer.value;backConfirmationAnswer.value=undefined;backConfirmationOpen.value=false;answer?.(accepted);});
    const publicState=useComputed$(()=>catalogPublicProps(props.state)),s=useComputed$(()=>catalogObservedState(props.state,props.componentId)),h=useComputed$(()=>props.state.__host??{});
    const boundary=useErrorBoundary();useTask$(({track})=>{track(()=>props.state.__host?.testConfiguration);boundary.error=undefined;});
    const configurationError = useSignal('');
    useVisibleTask$(({ track, cleanup }) => { track(() => props.state); const listener = (event: ErrorEvent) => { if (event.error instanceof TypeError && String(event.error.message).startsWith('SkipLink target not found')) {
        event.preventDefault();
        configurationError.value = String(event.error);
    } }; window.addEventListener('error', listener);const qerror=(event:Event)=>{const error=(event as CustomEvent).detail?.error;if(error instanceof TypeError)configurationError.value=String(error);};document.addEventListener('qerror',qerror);cleanup(()=>{window.removeEventListener('error',listener);document.removeEventListener('qerror',qerror);}); }, { strategy: "document-ready" });
    const receipt = useSignal('');
    const result = useSignal('');
    const route = useSignal('/local/current');
    const speech = useSignal(s.value.state??'idle'),speechDriver=useSignal<NoSerialize<AbortController>>(),speechActive=useSignal(false),speechLifecycle=useSignal('idle');
    const disposeSpeechDriver=$(()=>{speechDriver.value?.abort();speechDriver.value=undefined;speechActive.value=false;speechLifecycle.value='disposed';speech.value='idle';});
    const startSpeechDriver=$(()=>{if(!speechDriver.value||speechDriver.value.signal.aborted){const driver=new AbortController();driver.signal.addEventListener('abort',()=>{speechActive.value=false;speechLifecycle.value='disposed';},{once:true});speechDriver.value=noSerialize(driver);}speechActive.value=!!speechDriver.value&&!speechDriver.value.signal.aborted;speechLifecycle.value='playing';});
    const summary = useSignal('');
    const locale = useSignal('ko');
    const menuOpen = useSignal(false);
    let layout = useSignal<HTMLDivElement>();
    useVisibleTask$(({ track, cleanup }) => { track(() => props.state); const bar = layout.value?.querySelector<HTMLElement>('[data-krds-component="tab-bar"][data-krds-part="root"]'); if (!bar)
        return; const previousScrollPadding = document.documentElement.style.scrollPaddingBottom; const measure = () => { const height = bar.getBoundingClientRect().height; layout.value!.style.setProperty('--unofficial-krds-host-navigation-height', `${height}px`); if (props.componentId === 'tab-bar') {
        layout.value!.style.paddingBottom = `${height + 16}px`;
        document.documentElement.style.scrollPaddingBottom = `${height + 16}px`;
    } }; const observer = new ResizeObserver(measure); observer.observe(bar); measure(); cleanup(() => { observer.disconnect(); document.documentElement.style.scrollPaddingBottom = previousScrollPadding; }); }, { strategy: "document-ready" });
    const outlineSections = useComputed$(() => { const removed = props.state.__host?.removeSectionId; const filter = (items: any[]): any[] => items.filter(item => item.id !== removed).map((item:any) => ({ ...item, children: item.children ? filter(item.children) : undefined })); return filter(props.state.sections ?? []); });
    const draft = useSignal(h.value.selection ?? 'seoul');
    const children = useSignal((h.value.children ?? []).map((child: any) => ({ ...child, checked: child.defaultChecked })));
    const groupForm=useSignal<HTMLFormElement>();useVisibleTask$(({track,cleanup})=>{const records=track(()=>h.value.children)??[],form=groupForm.value;if(!form||!records.length)return;for(const record of records){const input=document.getElementById(record.id)as HTMLInputElement|null;if(input)input.defaultChecked=!!record.defaultChecked;}const change=(event:Event)=>{const input=event.target as HTMLInputElement;if(!records.some((record:any)=>record.id===input.id))return;children.value=children.value.map((record:any)=>record.id===input.id?{...record,checked:input.checked}:record);};const reset=(event:Event)=>{setTimeout(()=>{if(event.defaultPrevented)return;children.value=records.map((record:any)=>({...record,checked:!!record.defaultChecked}));},0);};form.addEventListener('change',change,true);form.addEventListener('reset',reset);cleanup(()=>{form.removeEventListener('change',change,true);form.removeEventListener('reset',reset);});},{strategy:'document-ready'});
    const reset=$((event:Event)=>{if(h.value.cancelReset)event.preventDefault();});
    const childSummary = () => { const eligible = children.value.filter((child: any) => !child.disabled); const selected = eligible.filter((child: any) => child.checked).length; return { checked: eligible.length > 0 && selected === eligible.length, indeterminate: selected > 0 && selected < eligible.length }; };
    const field = (name: string) => (detail: any) => props.emit(name, detail, detail);
    const value = $((detail: any) => props.emit('valueChange', detail, { value: detail.value }));
    const uncontrolledValue = $((detail: any) => { void props.emit('valueChange', detail, { value: detail.value }); });
    const textValue = props.state.value !== undefined ? value : uncontrolledValue;
    const checked = $((detail: any) => props.emit('checkedChange', detail, { checked: detail.checked }));
    const groupChecked = $(async (detail: {
        checked: boolean;
    }) => { await checked(detail); if (h.value.acceptChanges !== false) {
        children.value = children.value.map((child: any) => child.disabled ? child : { ...child, checked: detail.checked });
    } });
    const open = $((detail: any) => props.emit('openChange', detail, { open: detail.open }));
    const standaloneCoachOpen = $((detail: {open:boolean}) => { const actual=props.state; const rejected=detail.open===false&&actual.__host?.acceptStop===false&&catalogPublicProps(actual).open!==undefined; return props.emit('openChange',detail,rejected?undefined:{open:detail.open}); });
    const stop = $((detail: any) => {
        props.emit('stop', detail);
        if (h.value.acceptStop !== false && h.value.acceptChanges !== false) {
            const exposure = h.value.acceptPanelExposure !== false;
            props.patch({ running: false, ...(exposure && h.value.acceptOpenTrue !== false ? { open: true } : {}), ...(exposure && h.value.acceptTutorialTab !== false ? { activePanel: 'tutorial' } : {}) });
        }
    });
    const coachStop = $((detail: any) => { props.emit('stop', detail); if (h.value.acceptStop !== false && h.value.acceptChanges !== false)
        props.patch({ open: false, running: false, ...(h.value.acceptOpenTrue !== false ? { panelOpen: true } : {}), ...(h.value.acceptTutorialTab !== false ? { activePanel: 'tutorial' } : {}) }); });
    const TourTargets = component$((p: {
        steps: any[];
    }) => { return (p.steps ?? []).map(step => <div key={step.id}>{!h.value.targetRemoved && (step.requiresAction ? <button id={step.targetId} type="button" onClick$={(_,element) => { if (h.value.targetActionVerified)
        element.dataset.hostResult = 'confirmed'; }}>{step.title}</button> : <><label for={step.targetId}>{step.title}</label><input id={step.targetId}/></>)}<span id={`${step.targetId}-after`}><K.CoachMarkOutlet targetId={step.targetId}/></span></div>); });
    const verified = $(async(detail:{targetId:string})=>{if(h.value.targetActionVerified!==true)return false;const target=document.getElementById(detail.targetId);if(!target)return false;if(target.dataset.hostResult==='confirmed')return true;return await new Promise<boolean>(resolve=>{let completed=false;const finish=(value:boolean)=>{if(completed)return;completed=true;observer.disconnect();clearTimeout(timer);resolve(value);},observer=new MutationObserver(()=>{if(!target.isConnected)finish(false);else if(target.dataset.hostResult==='confirmed')finish(true);}),timer=setTimeout(()=>finish(false),5000);observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-host-result']});});});
    const tour = (slot?: string) => <K.CoachMark q:slot={slot} onStop$={stop} onTargetAction$={verified} open={Boolean(s.value.running)} steps={(s.value.tasks?.find((task:any)=>task.id===s.value.activeTaskId)?.steps??[]).map((step:any)=>({...step,insertionBoundaryId:`${step.targetId}-after`}))} stepId={s.value.activeStepId??undefined} onStepChange$={detail=>props.emit('stepChange',detail,{activeStepId:detail.id})} startActionId={s.value.startActionId} fallbackFocusId={s.value.fallbackFocusId}><TourTargets steps={s.value.tasks?.find((task:any)=>task.id===s.value.activeTaskId)?.steps??[]}/></K.CoachMark>;
    let uploadForm = useSignal<HTMLFormElement>();
    useVisibleTask$(({ track, cleanup }) => {
        track(() => props.state);
        if (!uploadForm.value)
            return;
        const formdata = (event: FormDataEvent) => K.appendCommittedFiles(event.formData, String(s.value.name), s.value.files ?? [], Boolean(s.value.disabled));
        uploadForm.value!.addEventListener('formdata', formdata);
        cleanup(() => uploadForm.value?.removeEventListener('formdata', formdata));
    }, { strategy: "document-ready" });
    useVisibleTask$(({ track, cleanup }) => {
        track(() => props.state);
        if (props.componentId === 'language-switcher')
            document.documentElement.lang = track(()=>props.state.currentLocale)??'ko';
    }, { strategy: "document-ready" });
    const openChange = () => open;
    const request = $(async(detail: any) => {
        if(detail.action==='stop'&&speech.value==='idle')return;
        props.emit('request', detail);
        if (h.value.acceptChanges !== false && !s.value.rejectChanges) {
            const state = detail.action === 'play' || detail.action === 'resume' ? 'playing' : detail.action === 'pause' ? 'paused' : 'idle';
            if(state==='playing')await startSpeechDriver();else if(state==='idle')await disposeSpeechDriver();else speechLifecycle.value='paused';speech.value = state;
            summary.value = detail.summary;
            props.patch({ state });
        }
    });
    useVisibleTask$(({track,cleanup})=>{const mounted=track(()=>props.state.__host?.mounted),removed=track(()=>props.state.__routeRemoved);if(props.componentId!=='tts')return;if(mounted===false||removed)void disposeSpeechDriver();else if(speech.value==='playing'||speech.value==='paused')void startSpeechDriver();cleanup(()=>{speechDriver.value?.abort();speechDriver.value=undefined;});},{strategy:'document-ready'});
    const content = () => <>
 {pageFrameParts.includes(props.componentId) && <>{h.value.specimenLabel || props.componentId === 'identifier' || s.value.institution ? <p>{h.value.specimenLabel ?? governmentSpecimen}</p> : null}<K.PageFrame {...pageFrameProps(props.componentId, publicState.value, h.value, $(() => props.emit('searchRequest', {}))) as K.PageFrameProps} onConfigurationError$={(detail) => configurationError.value = detail.message}><h1>본문</h1><button type="button">본문 작업</button>{(s.value.links ?? []).slice(1).map((link: any) => <section key={link.targetId} id={link.targetId} tabIndex={-1}><h2>{link.label}</h2></section>)}{props.componentId === 'header' ? <div style={{ height: `${h.value.pageHeight ?? 1200}px` }}/> : null}</K.PageFrame></>}
 {props.componentId === 'main-menu' && <><K.MainMenu {...publicState.value as any} onQueryChange$={(detail: { value: string }) => { props.emit('queryChange', detail, { query: detail.value }); }} onExpandedChange$={detail => props.emit('expandedChange', detail, { expandedId: detail.id })} onMobileOpenChange$={detail => props.emit('mobileOpenChange', detail, { mobileOpen: detail.open })}/>{h.value.searchResults ? <section data-krds-host="menu-search-results" aria-label="메뉴 검색 결과">{(h.value.searchResults?.filter((item: any) => !s.value.query || item.label.includes(s.value.query)) ?? []).map((item:any) => <a href={item.href}>{item.label}</a>)}</section> : null}</>}
 {props.componentId === 'breadcrumb' && <><K.Breadcrumb {...publicState.value as any}/><h1>신청 안내</h1></>}
 {props.componentId === 'side-navigation' && <K.SideNavigation {...publicState.value as any} onExpandedChange$={detail => props.emit('expandedChange', detail, { expandedIds: detail.ids })}/>}
 {props.componentId === 'in-page-navigation' && <div class="catalog-outline"><div class="catalog-outline-navigation"><K.InPageNavigation {...publicState.value as any} sections={outlineSections.value} onActiveChange$={detail => props.emit('activeChange', detail, { activeId: detail.id })}/></div><div class="catalog-outline-body"><OutlineBody items={outlineSections.value} depth={0}/></div></div>}
 {props.componentId === 'pagination' && <>{s.value.variant === 'load-more' ? <><ul>{((h.value.localItems ?? Array.from({ length: s.value.loadMore?.total ?? 24 }, (_, index) => index + 1)).slice(0, s.value.loadMore?.shown ?? 10) ?? []).map((item:any, index:number) => <li id={`result-${index + 1}`} tabIndex={-1} data-krds-host={index + 1 === s.value.__firstAdded ? 'first-added-result' : undefined}>예제 결과 {typeof item === 'object' ? item.label ?? item.id : item}</li>)}</ul><output data-krds-host="shown-count">{s.value.loadMore?.shown ?? 10}</output></> : null}<K.Pagination {...publicState.value as any} hrefForPage$={page => String(s.value.hrefTemplate ?? '/local/results?page={page}').replace('{page}', String(page))} onPageChange$={s.value.variant === 'direct-page' ? $((detail:any) => props.emit('pageChange', detail, { page: detail.page })) : undefined} loadMore={s.value.variant === 'load-more' ? { ...s.value.loadMore, shown: s.value.loadMore?.shown ?? 10, total: s.value.loadMore?.total ?? 24, pending: !!s.value.loadMore?.pending, onLoadMore: $(() => { props.emit('loadMore', {}); if (h.value.loadMoreSucceeds === false || h.value.loadResult === 'error')
            return; const before = s.value.loadMore?.shown ?? 10; const shown = Math.min(s.value.loadMore?.total ?? 24, before + (h.value.appendCount ?? 10)); props.patch({ loadMore: { ...s.value.loadMore, shown, firstNewItemId: `result-${before + 1}` }, __firstAdded: before + 1 }); }) } : undefined}/></>}
 {props.componentId === 'structured-list' && <><K.StructuredList {...publicState.value as any} toolbar={h.value.toolbar ?? s.value.toolbar} itemActionsById={h.value.itemActions?Object.fromEntries((s.value.items??[]).map((item:any)=>[item.id,<><button type="button" onClick$={()=>result.value=`${item.title} 공유됨`}>공유</button><button type="button" onClick$={()=>result.value=`${item.title} 저장됨`}>저장</button></>])):undefined} onToolbarAction$={detail => { props.emit('toolbarAction', detail); props.patch({ items: [...s.value.items].reverse() }); }} selection={s.value.selection ? { ids: s.value.selection.ids ?? [], onChange: $((detail:any) => props.emit('selectionChange', detail, { selection: { ...s.value.selection, ids: detail.ids } })) } : undefined} sort={s.value.sort ? { ...s.value.sort, onChange: $((detail: any) => { props.emit('sortChange', detail, { sort: detail, items: [...s.value.items].reverse() }); }) } : undefined}/><p role="status">{result.value}</p></>}
 {props.componentId === 'critical-alert' && <K.CriticalAlert {...publicState.value as any}/>}
 {props.componentId === 'disclosure' && <K.Disclosure {...publicState.value as any} onOpenChange$={open}>{s.value.content}{h.value.contentLink ? <a href={h.value.contentLink?.href}>{h.value.contentLink?.label}</a> : null}</K.Disclosure>}
 {props.componentId === 'badge' && <><K.Badge {...publicState.value as any}/>{(h.value.samples??[]).map((sample:any,index:number)=><K.Badge key={index} {...publicState.value as any} {...sample}/>)}</>}
 {props.componentId === 'accordion' && <K.Accordion {...publicState.value as any} contentById={Object.fromEntries(s.value.items.map((item: any) => [item.id, <><p>{Array.from({ length: h.value.repeatContent ?? 1 }, () => item.content).join(' ')}</p>{h.value.panelLink ? <a href={h.value.panelLink?.href}>{h.value.panelLink?.label}</a> : null}</>]))} onOpenChange$={detail => props.emit('openChange', detail, { openIds: detail.ids })}/>}
 {props.componentId === 'image' && <>{h.value.imageLink ? <a href={h.value.imageLink?.href} aria-label={h.value.imageLink?.label}><K.Image {...publicState.value as any} decorative={true}/></a> : <K.Image {...publicState.value as any}/>}{h.value.descriptionText ? <p id={s.value.descriptionId}>{h.value.descriptionText}</p> : null}</>}
 {props.componentId === 'carousel' && <K.Carousel {...publicState.value as any} onIndexChange$={detail => props.emit('indexChange', detail, { index: detail.index })} onPlayingChange$={detail => props.emit('playingChange', detail, { playing: detail.playing })}/>}
 {props.componentId === 'table' && <K.Table {...publicState.value as any} onSortChange$={s.value.sort || h.value.sortable ? $((detail:any) => props.emit('sortChange', detail, { sort: detail, rows: [...s.value.rows].reverse() })) : undefined}/>}
 {props.componentId === 'text-list' && <K.TextList {...publicState.value as any}/>}
 {props.componentId === 'favicon' && <><K.Favicon {...publicState.value as any}/><h2>로컬 파비콘 미리보기</h2><p>로컬 파비콘: 브라우저 head에 등록된 아이콘입니다.</p><img src={s.value.light.href} alt="독립 예제 파비콘 미리보기" width="48" height="48"/></>}
 {props.componentId === 'link' && <K.Link {...publicState.value as any}/>}
 {props.componentId === 'fab' && <><K.FAB {...publicState.value as any} showLabel={s.value.showLabel} actions={s.value.actions?.map((action: any) => ({ ...action, onAction: $(() => { result.value = action.label; props.emit('action', { id: action.id }); }) }))} onAction$={() => { result.value = '새 신청 시작'; props.emit('action', {}); }} onExpandedChange$={detail => props.emit('expandedChange', detail, { expanded: detail.expanded })}/><output data-krds-host="result">{result.value}</output></>}
 {props.componentId === 'radio-group' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.RadioGroup {...publicState.value as any} onValueChange$={value}/><button type="reset">초기화</button></form>}
 {props.componentId === 'checkbox' && <form ref={groupForm} preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.Checkbox {...publicState.value as any} defaultChecked={children.value.length?undefined:publicState.value.defaultChecked} checked={children.value.length ? childSummary().checked : publicState.value.checked} indeterminate={children.value.length ? childSummary().indeterminate : publicState.value.indeterminate} onCheckedChange$={children.value.length ? groupChecked : checked}/>{(children.value ?? []).map((child:any, index:number) => <label><input id={child.id} type="checkbox" disabled={child.disabled} checked={child.checked} onChange$={(_,element) => children.value = children.value.map((item: any, i: number) => i === index ? { ...item, checked: element.checked } : item)}/>{child.id} 항목</label>)}<button type="reset">초기화</button></form>}
 {props.componentId === 'tag' && <><K.Tag {...publicState.value as any} appliedBarId={h.value.appliedBarId ?? s.value.appliedBarId} onSelectionChange$={(detail: { ids: readonly string[] }) => props.emit('selectionChange', detail, { selectedIds: detail.ids })} onRemove$={(detail: { id: string }) => props.emit('remove', detail, { items: s.value.items.filter((item: any) => item.id !== detail.id) })} onAdd$={(detail: { id: string }) => props.emit('add', detail, { selectedIds: [...(s.value.selectedIds ?? []), detail.id] })} onClear$={() => props.emit('clear', {}, { items: [] })}/><div id={h.value.appliedBarId || 'applied-filters'} tabIndex={-1}>적용 필터 {(s.value.selectedIds ?? []).map((id:any) => <span>{s.value.items.find((item: any) => item.id === id)?.label}</span>)}</div><p data-krds-host="filtered-results">{(s.value.selectedIds ?? []).map((id: string) => s.value.items.find((item: any) => item.id === id)?.label).join(', ') || '전체 결과'}</p><button id="add-filter" type="button">필터 추가</button></>}
 {props.componentId === 'switch' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.Switch {...publicState.value as any} helpId="switch-help" onCheckedChange$={checked}/><p id="switch-help">{h.value.helpText ?? '로컬 알림 설정'}</p><button type="reset">초기화</button></form>}
 {props.componentId === 'step-indicator' && <><K.StepIndicator {...publicState.value as any} onStepRequest$={detail => props.emit('stepRequest', detail)}/>{h.value.skipDestination ? <><button type="button" data-krds-host="skip-action" onClick$={() => { props.emit('stepRequest', { id: 'skip' }); route.value = h.value.skipDestination; }}>선택 단계 건너뛰기</button><p data-krds-host="route">{route.value}</p></> : null}</>}
 {props.componentId === 'spinner' && <K.Spinner {...publicState.value as any}/>}
 {props.componentId === 'help-panel' && <K.HelpPanel {...publicState.value as any} openerId={h.value.panelOpenerId} showOpener={!h.value.removePanelOpener} showTopicTriggers={!h.value.removeTopicTrigger} onOpenChange$={open} onTopicChange$={detail => props.emit('topicChange', detail, { selectedTopicId: detail.id })}/>}
 {props.componentId === 'tutorial-panel' && <K.TutorialPanel {...publicState.value as any} helpContent={h.value.layout==='narrow-modal'?tour():undefined} startActionVisible={h.value.startActionPresent !== false} onStart$={detail=>{props.emit('start',detail);if(h.value.acceptStart!==false&&h.value.acceptChanges!==false)props.patch({running:true,activeTaskId:detail.taskId,activeStepId:detail.stepId});}} onOpenChange$={open} onActivePanelChange$={detail=>props.emit('activePanelChange',detail,{activePanel:detail.value})} onTaskChange$={detail=>props.emit('taskChange',detail,{activeTaskId:detail.id})} onStepChange$={detail=>props.emit('stepChange',detail,{activeStepId:detail.id})} onStop$={stop}>{h.value.layout!=='narrow-modal'&&tour('targets')}</K.TutorialPanel>}

 {props.componentId === 'contextual-help' && !h.value.removeTrigger && <K.ContextualHelp {...publicState.value as any} onOpenChange$={open}>{h.value.relatedLink ? <a href={h.value.relatedLink?.href}>{h.value.relatedLink?.label}</a> : null}</K.ContextualHelp>}
 {props.componentId === 'coach-mark' && <>{!h.value.linkedTutorial&&h.value.startActionPresent!==false?<button id={s.value.startActionId} type="button" onClick$={()=>open({open:true})}>따라하기 시작</button>:null}{h.value.linkedTutorial?<K.TutorialPanel tasks={[{id:'local-tour',title:'로컬 따라하기',steps:s.value.steps}]} activeTaskId="local-tour" activeStepId={s.value.stepId} open={Boolean(s.value.panelOpen)} activePanel={s.value.activePanel??'tutorial'} running={Boolean(s.value.open)} startActionVisible={h.value.startActionPresent!==false} startActionId={s.value.startActionId} fallbackFocusId={s.value.fallbackFocusId} onOpenChange$={detail=>props.emit('panelOpenChange',detail,{panelOpen:detail.open})} onActivePanelChange$={detail=>props.emit('activePanelChange',detail,{activePanel:detail.value})} onTaskChange$={detail=>props.emit('taskChange',detail)} onStepChange$={detail=>props.emit('stepChange',detail,{stepId:detail.id})} onStop$={coachStop}><K.CoachMark {...publicState.value as any} q:slot={h.value.linkedTutorial&&h.value.layout!=='narrow-modal'?'targets':undefined} onTargetAction$={verified} onOpenChange$={open} onStepChange$={detail=>props.emit('stepChange',detail,{stepId:detail.id})}><TourTargets steps={s.value.steps}/></K.CoachMark></K.TutorialPanel>:<K.CoachMark {...publicState.value as any} q:slot={h.value.linkedTutorial&&h.value.layout!=='narrow-modal'?'targets':undefined} onTargetAction$={verified} onOpenChange$={standaloneCoachOpen} onStepChange$={detail=>props.emit('stepChange',detail,{stepId:detail.id})}><TourTargets steps={s.value.steps}/></K.CoachMark>}</>}
 {props.componentId === 'tooltip' && !h.value.removeTrigger && <><button type="button">이전 작업</button><K.Tooltip {...publicState.value as any} onOpenChange$={open}/><button type="button" id="tooltip-next">다음 작업</button></>}
 {props.componentId === 'tts' && <>{h.value.mounted !== false && !s.value.__routeRemoved ? <K.TTS {...publicState.value as any} onRequest$={request}/> : null}<p data-krds-host="speech-state">{speech.value}</p><p data-krds-host="speech-summary">{summary.value}</p><output data-krds-host="speech-driver-active">{String(speechActive.value)}</output><output data-krds-host="speech-driver-lifecycle">{speechLifecycle.value}</output></>}
 {props.componentId === 'textarea' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.Textarea {...publicState.value as any} helpId={s.value.helpId ?? 'textarea-help'} onValueChange$={textValue}/><p id={s.value.helpId ?? 'textarea-help'}>{h.value.helpText}</p>{s.value.invalid ? <p id={s.value.errorId ?? 'textarea-error'}>{h.value.errorText}</p> : null}<button type="reset">초기화</button></form>}
 {props.componentId === 'text-input' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.TextInput {...publicState.value as any} onValueChange$={textValue} iconAction={s.value.iconAction ? { label: s.value.iconAction.label, onAction: $(() => props.emit('iconAction', {})) } : undefined}/>{s.value.errorId ? <p id={s.value.errorId}>{h.value.errorText}</p> : null}<button type="reset">초기화</button></form>}
 {props.componentId === 'file-upload' && <><form preventdefault:submit preventdefault:reset={!!h.value.cancelReset} ref={uploadForm} onReset$={event => {
            if (h.value.cancelReset)
                event.preventDefault();
            else if (h.value.hostResetClears)
                queueMicrotask(() => props.patch({ files: [] }));
        }} onSubmit$={(event,form) => { event.preventDefault(); const data = new FormData(form); receipt.value = data.getAll(s.value.name).map(file => file instanceof File ? `${file.name} ${file.size} ${file.type}` : String(file)).join('; '); props.patch({ files: s.value.files.map((record: any) => ({ ...record, status: 'success', progress: 100 })) }); }}><K.FileUpload {...publicState.value as any} variant={h.value.pickerPresentation === 'button' ? 'button' : 'dropzone'} onFilesChange$={detail => props.emit('filesChange', detail, { files: detail.value })} onFilesRejected$={detail => props.emit('filesRejected', detail)}/><button type="submit">제출</button><button type="reset">초기화</button></form><output data-krds-host="upload-receipt">{receipt.value}</output></>}
 {props.componentId === 'language-switcher' && <><K.LanguageSwitcher {...publicState.value as any} onOpenChange$={open} onLocaleRequest$={detail => { props.emit('localeRequest', detail, { currentLocale: detail.locale }); if (h.value.acceptChanges !== false && !s.value.rejectChanges)
        locale.value = detail.locale; }}/><p data-krds-host="locale-content" lang={s.value.currentLocale}>{s.value.currentLocale === 'en' ? 'English local service' : '한국어 로컬 서비스'}</p></>}
 {props.componentId === 'resize' && <>{h.value.mounted !== false && !s.value.__routeRemoved ? <K.Resize {...publicState.value as any} onValueChange$={value} onOpenChange$={open}/> : null}<section data-krds-host="resize-content" style={{ 'font-size': `${h.value.mounted === false || s.value.__routeRemoved ? 16 : 16 * (s.value.levels ?? []).find((level: any) => level.id === s.value.value)?.percent / 100 || 16}px` }}>화면 크기 예제 텍스트</section></>}
 {props.componentId === 'accessible-media' && <><K.AccessibleMedia {...publicState.value as any}/><p>대본·자막의 정확성과 동기화는 콘텐츠 제작자가 검토해야 합니다.</p></>}
 {props.componentId === 'visually-hidden' && <><K.VisuallyHidden {...publicState.value as any} control={<input data-krds-component="visually-hidden" data-krds-part="overlay-control" type="checkbox" aria-label="동의"/>} surrogate={<span>동의</span>}>{s.value.variant === 'interactive-overlay' ? <input type="checkbox" aria-label="동의"/> : undefined}</K.VisuallyHidden><button aria-describedby={s.value.id} type="button">{h.value.visibleControlLabel ?? '신청 제출'}</button></>}
 {props.componentId === 'range-slider' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.RangeSlider {...publicState.value as any} onValueChange$={value}/><button type="reset">초기화</button></form>}
 {props.componentId === 'back-button' && <><K.BackButton {...publicState.value as any} requestConfirmation$={requestBackConfirmation} onBackRequest$={detail => { props.emit('backRequest', detail); route.value = h.value.history?.at(-2) ?? s.value.fallbackHref ?? '/local/parent'; }}/><p data-krds-host="route">{route.value}</p><label>미저장 메모<input data-krds-host="dirty-input" value="수정 중"/></label><button type="button" onClick$={() => { document.querySelector<HTMLButtonElement>('[data-krds-component="back-button"][data-krds-part="root"]')?.click(); }}>브라우저 뒤로가기 모의</button><K.Modal title={h.value.confirmationDialog?.title ?? '작성 중인 내용이 있습니다'} description={h.value.confirmationDialog?.description ?? '이전 화면으로 이동하면 입력 내용이 사라질 수 있습니다.'} open={backConfirmationOpen.value} onOpenChange$={({ open }) => { if (!open) return settleBackConfirmation(false); }} actions={<><button type="button" onClick$={() => settleBackConfirmation(false)}>취소</button><button type="button" onClick$={() => settleBackConfirmation(true)}>확인</button></>}>입력한 내용이 저장되지 않았습니다.</K.Modal></>}
 {props.componentId === 'bottom-sheet' && <><button id={h.value.openerId ?? 'sheet-opener'} type="button" onClick$={() => open({ open: true })}>지역 선택 열기</button><K.BottomSheet {...publicState.value as any} returnFocusId={h.value.openerId ?? 'sheet-opener'} onOpenChange$={open} onCancel$={() => draft.value = h.value.selection ?? 'seoul'}><fieldset><legend>지역</legend><label><input type="radio" name="sheet-region" value="seoul" checked={draft.value === 'seoul'} onChange$={() => draft.value = 'seoul'}/>서울</label><label><input type="radio" name="sheet-region" value="busan" checked={draft.value === 'busan'} onChange$={() => draft.value = 'busan'}/>부산</label></fieldset><button type="button" onClick$={() => { result.value = draft.value; open({ open: false, reason: 'close' }); }}>선택 완료</button></K.BottomSheet><output data-krds-host="committed-selection">{result.value || h.value.selection}</output></>}
 {props.componentId === 'quantity-toggle' && <form preventdefault:reset={!!h.value.cancelReset} onReset$={reset}><K.QuantityToggle {...publicState.value as any} disabled={s.value.disabled} onValueChange$={value}/><button type="reset">초기화</button></form>}
 {props.componentId === 'toast' && <><button type="button" onClick$={() => { const message = h.value.actionMessage ?? s.value.message; result.value = message?.text ?? '신청이 저장되었습니다.'; props.patch({ message }); }}>신청 저장</button><button type="button" onClick$={() => { const node = document.getElementById(h.value.persistentResult?.id ?? 'saved-result'); if (node) {
        node.tabIndex = -1;
        node.focus();
    } }}>{h.value.persistentResult?.discoverableLabel ?? '처리 결과 확인'}</button><p id={h.value.persistentResult?.id ?? s.value.message?.persistentResultId ?? 'saved-result'} data-krds-host="result">{result.value || h.value.persistentResult?.text || s.value.message?.text}</p>{h.value.mounted !== false && !s.value.__routeRemoved ? <K.Toast {...publicState.value as any} onDismiss$={detail => {
            props.emit('dismiss', detail);
            if (h.value.acceptDismissal !== false)
                props.patch({ message: null });
        }}/> : null}</>}
 {props.componentId === 'snackbar' && <><button id="after-notification" type="button">다음 작업</button>{h.value.mounted !== false && !s.value.__routeRemoved ? <K.Snackbar {...publicState.value as any} fallbackFocusId="after-notification" onDismiss$={detail => {
            props.emit('dismiss', detail);
            if (h.value.acceptDismissal !== false)
                props.patch({ message: null });
        }} onAction$={detail => { props.emit('action', detail); result.value = '실행 취소 완료'; }}/> : null}<p data-krds-host="result">{result.value}</p></>}
 {props.componentId === 'tab-bar' && <><div style={{ height: '140rem' }}>주요 화면을 탐색하세요.</div><button type="button" data-krds-host="last-content-action" style={{ 'margin-bottom': '12rem', 'scroll-margin-bottom': 'calc(var(--unofficial-krds-host-navigation-height, 8rem) + 2rem)' }}>마지막 본문 작업</button><K.TabBar {...publicState.value as any} menuAction={s.value.menuAction ? { label: s.value.menuAction.label ?? '전체메뉴', onRequest: $(() => menuOpen.value = true) } : undefined}/><K.Modal title="전체메뉴" open={menuOpen.value} onOpenChange$={({ open }) => menuOpen.value = open}><ul>{(s.value.items ?? []).map((item:any) => <li><a href={item.href}>{item.label}</a></li>)}</ul></K.Modal></>}
 </>;
    if(boundary.error)return <p role="alert" data-krds-host="configuration-error">{String(boundary.error)}</p>;
    return <div ref={layout} data-krds-host-layout="catalog" data-krds-host={['fab', 'toast', 'snackbar', 'tab-bar'].includes(props.componentId) ? 'bottom-layout' : props.componentId === 'footer' ? 'short-page' : undefined} style={props.componentId === 'footer' ? { display: 'flex', 'flex-direction': 'column', 'min-height': '100dvh' } : undefined}>{props.componentId === 'footer' || !pageFrameParts.includes(props.componentId) ? <button type="button" data-krds-host="outside-action" id="outside-action" onClick$={() => result.value = '외부 작업 완료'}>외부 작업</button> : null}{(['resize', 'tts', 'toast', 'snackbar', 'favicon'].includes(props.componentId) || (h.value.mounted !== false && !s.value.__routeRemoved)) ? <CatalogBoundary resetKey={JSON.stringify(h.value.testConfiguration??{})}><div key={props.componentId} style={{display:'contents'}}>{content()}</div></CatalogBoundary> : null}{['fab', 'toast', 'snackbar'].includes(props.componentId) ? <K.TabBar currentId="home" items={[{ id: 'home', label: '홈', href: '/local/home', icon: '⌂' }, { id: 'apply', label: '신청', href: '/local/apply', icon: '+' }, { id: 'profile', label: '내 정보', href: '/local/profile', icon: '○' }]}/> : null}{props.componentId !== 'footer' && pageFrameParts.includes(props.componentId) ? <button type="button" data-krds-host="outside-action" id="outside-action" onClick$={() => result.value = '외부 작업 완료'}>외부 작업</button> : null}{configurationError.value ? <p data-krds-host="configuration-error" role="alert">{configurationError.value}</p> : null}{s.value.fallbackFocusId ? <button id={s.value.fallbackFocusId} type="button">{h.value.fallbackLabel??'다음 작업'}</button> : null}</div>;
});
