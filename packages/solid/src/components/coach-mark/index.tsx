import type { CoachMarkIds } from '@unofficial-krds/contracts';
import { TutorialCoordinator } from '../../internal/tutorial-context';
import { Show, createMemo, createEffect, createSignal, createUniqueId, onSettled, untrack, useContext } from 'solid-js';
import { Portal } from '@solidjs/web';
import { coachPosition, hostAccepted, type CoachMarkContract } from '@unofficial-krds/contracts';
import { owned, stateValue, ignoredKey, restore, validateConfiguration } from '../../internal/catalog';
export type CoachMarkProps=CoachMarkContract;
export function CoachMark<const Id extends string, const Used extends string>(props: CoachMarkProps & CoachMarkIds<Id, Used>){
 const coordinator=useContext(TutorialCoordinator);const linked=()=>Boolean(coordinator||props.onStop);const uid=createUniqueId();
 const open=stateValue(()=>props.open,()=>props.defaultOpen,()=>false,open=>props.onOpenChange?.({open}));
 const step=stateValue<string>(()=>props.stepId,()=>props.defaultStepId,()=>props.steps[0]?.id??'');
 const [mounted,setMounted]=createSignal(false);
 const [revision,setRevision]=createSignal(0),[pendingAction,setPendingAction]=createSignal(false),[rectangle,setRectangle]=createSignal<DOMRect>(),[presentation,setPresentation]=createSignal<HTMLDivElement>();
 const current=()=>props.steps.find(item=>item.id===step.read());
 const target=createMemo(()=>{revision();return mounted()&&typeof document!=='undefined'&&current()?document.getElementById(current()!.targetId):null;});
 const boundary=createMemo(()=>{revision();if(!mounted()||typeof document==='undefined')return null;const record=props.boundaries.find(record=>record.targetId===current()?.targetId);if(!record)return null;const insertion=document.getElementById(record.insertionBoundaryId),actualTarget=target();if(!insertion||!actualTarget||insertion.getRootNode()!==actualTarget.getRootNode())return null;let cursor:Element|null=actualTarget;while(cursor&&cursor!==document.body){if(cursor.nextElementSibling)return cursor.nextElementSibling===insertion?insertion:null;cursor=cursor.parentElement;}return null;});
 const ready=()=>Boolean(target()&&boundary());
 createEffect(()=>({box:ready()?rectangle():undefined,node:presentation()}),({box,node})=>{
  if(!node)return;
  if(!box){for(const property of ['position','overflow','max-height'])node.style.removeProperty(property);return;}
  const place=coachPosition(box,{width:node.offsetWidth,height:node.scrollHeight},{width:innerWidth,height:innerHeight});
  Object.assign(node.style,{position:'fixed',overflow:'auto',left:`${place.left}px`,top:`${place.top}px`,maxHeight:`${place.maxHeight}px`});
 });
 let pendingStop=false,previous=untrack(open.read),generation=0;let heading:HTMLHeadingElement|undefined;
 const requireActionDriver=()=>{if(props.steps.some(item=>item.requiresAction)&&!props.onTargetAction)throw new TypeError('Action-gated CoachMark requires a verified host target-action driver');};
 validateConfiguration(requireActionDriver);
 const stop=(reason:'stop'|'finish'|'target-removed'|'route-change')=>{pendingStop=true;if(coordinator){coordinator.requestStop(reason);return;}if(props.onStop)props.onStop({reason,running:false,returnTo:{panel:'tutorial',open:true,startActionId:props.startActionId}});else open.request(false);};
 const move=(reason:'previous'|'next'|'target-action')=>{const index=props.steps.findIndex(item=>item.id===step.read());const next=props.steps[index+(reason==='previous'?-1:1)];if(next){step.request(next.id);props.onStepChange?.({id:next.id,reason});}else if(reason!=='previous')stop('finish');};
 onSettled(()=>{setMounted(true);setRevision(value=>value+1);const observer=new MutationObserver(()=>setRevision(value=>value+1));observer.observe(document.body,{childList:true,subtree:true});return()=>observer.disconnect();});
 type Placement={isOpen:boolean;actualTarget:HTMLElement|null;actualBoundary:Element|null;stepId:string};
 const samePlacementKeepsFocus=(previous:Placement,next:Placement)=>previous.isOpen===next.isOpen&&previous.actualTarget===next.actualTarget&&previous.actualBoundary===next.actualBoundary&&previous.stepId===next.stepId;
 const placement=createMemo<Placement>(()=>({isOpen:open.read(),actualTarget:target(),actualBoundary:boundary(),stepId:step.read()}),{equals:samePlacementKeepsFocus});
 createEffect(()=>({...placement(),item:untrack(current)}),({isOpen,actualTarget,actualBoundary,stepId,item})=>{
  const token=++generation;setPendingAction(false);
  if(!isOpen||!actualTarget||!actualBoundary||!item)return;
  actualTarget.scrollIntoView({block:'nearest'});queueMicrotask(()=>{if(token===generation)heading?.focus();});
  const measure=()=>setRectangle(actualTarget.getBoundingClientRect());measure();const observer=new ResizeObserver(measure);observer.observe(actualTarget);document.addEventListener('scroll',measure,true);window.addEventListener('resize',measure);
  let task:ReturnType<typeof setTimeout>|undefined;
  const action=()=>{
   if(!item.requiresAction||pendingAction())return;setPendingAction(true);
   // Wait until native/delegated target handlers have committed their host result.
   task=setTimeout(async()=>{const verified=await hostAccepted(()=>props.onTargetAction!({stepId,targetId:actualTarget.id}));if(token!==generation)return;setPendingAction(false);if(verified&&open.read()&&step.read()===stepId&&target()===actualTarget&&actualTarget.isConnected)move('target-action');},0);
  };
  actualTarget.addEventListener('click',action);
  return()=>{generation++;clearTimeout(task);observer.disconnect();document.removeEventListener('scroll',measure,true);window.removeEventListener('resize',measure);actualTarget.removeEventListener('click',action);};
 });
 createEffect(()=>({actual:open.read(),isLinked:linked()}),({actual,isLinked})=>{if(previous&&!actual&&pendingStop){pendingStop=false;if(!isLinked)queueMicrotask(()=>restore(document.getElementById(props.startActionId)??undefined,props.fallbackFocusId));}previous=actual;});
 onSettled(()=>()=>{generation++;if(open.read()&&!linked())queueMicrotask(()=>restore(document.getElementById(props.startActionId)??undefined,props.fallbackFocusId));});
 function Popover(){return <div ref={setPresentation} {...owned('coach-mark','root',!ready()?'open missing-target':pendingAction()?'open waiting':'open current-step')} onKeyDown={event=>{if(!ignoredKey(event)&&event.key==='Escape'){event.preventDefault();stop('stop');}}}>
  <Show when={target()&&rectangle()}>{box=><div {...owned('coach-mark','spotlight')} aria-hidden="true" style={{left:`${box().left}px`,top:`${box().top}px`,width:`${box().width}px`,height:`${box().height}px`}}/>}</Show>
  <div {...owned('coach-mark','popover',!ready()?'missing-target':pendingAction()?'waiting':'')} role="region" aria-labelledby={`${uid}-title`}>
   <h3 ref={heading} id={`${uid}-title`} tabindex={-1} {...owned('coach-mark','title')}>{current()?.title}</h3>
   <p {...owned('coach-mark','instruction')}>{ready()?current()?.instruction:'대상을 찾을 수 없습니다. 따라하기를 중지하거나 화면을 확인하세요.'}</p>
   <p {...owned('coach-mark','position')}>{`${props.steps.findIndex(item=>item.id===step.read())+1} / ${props.steps.length}`}</p>
   <div {...owned('coach-mark','actions')}><button type="button" {...owned('coach-mark','stop')} onClick={()=>stop('stop')}>그만보기</button><button type="button" {...owned('coach-mark','previous')} hidden={props.steps[0]?.id===step.read()} disabled={!ready()} onClick={()=>move('previous')}>이전</button><button type="button" {...owned('coach-mark','next')} disabled={current()?.requiresAction||!ready()} onClick={()=>move('next')}>{props.steps.length===1?'확인':props.steps.at(-1)?.id===step.read()?'마치기':'다음'}</button></div>
  </div>
 </div>;}
 return <Show when={mounted()&&open.read()}><Show when={boundary()} fallback={<Popover/>}>{mount=><Portal mount={mount()}><Popover/></Portal>}</Show></Show>;
}
