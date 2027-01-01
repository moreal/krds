import {$,component$,useComputed$,useId,useSignal,useVisibleTask$, type JSXOutput, type PublicProps }from '@builder.io/qwik';
import type { ResizeContract, ResizeIds } from '@unofficial-krds/contracts';
import{afterRender,owned,useField,ignoredKey,type NativeContract, type ComponentRest }from '../../internal/catalog';
export type ResizeProps=NativeContract<ResizeContract>;
// KRDS component_10_02 L896-905: the official five scales, each with its descriptive wording (L918).
const defaults=[{id:'90',label:'작게 90%',percent:90},{id:'100',label:'보통 100%',percent:100},{id:'110',label:'조금 크게 110%',percent:110},{id:'130',label:'크게 130%',percent:130},{id:'150',label:'가장 크게 150%',percent:150}];
export const Resize: <const Id extends string, const Used extends string>(props: PublicProps<ResizeProps> & ResizeIds<Id, Used>, ...rest: ComponentRest) => JSXOutput = component$<ResizeProps>(props=>{
 const id=useId(),value=useField<string>(props,'value','defaultValue','100'),open=useField<boolean>(props,'open','defaultOpen',false),trigger=useSignal<HTMLButtonElement>(),root=useSignal<HTMLDivElement>(),seen=useSignal<string[]>([]);
 const levels=useComputed$(()=>props.levels??defaults);
 const change=$(async(next:string)=>{await value.request(next,()=>props.onValueChange$?.({value:next}));});
 const show=$(async(next:boolean,returnFocus=true)=>{await open.request(next,()=>props.onOpenChange$?.({open:next}));if(next||!returnFocus)return;if(open.controlled.value)await afterRender();if(!open.controlled.value||!open.value.value)trigger.value?.focus();});
 const base=useComputed$(()=>levels.value.find(level=>level.percent===100));
 const pick=$(async(next:string)=>{await change(next);await show(false);});
 const keyAction=$(async(key:string,token:string)=>{
  if(seen.value.includes(token))return;seen.value=[...seen.value,token].slice(-64);
  if(key==='Escape'&&open.value.value)await show(false);
  else if(!open.value.value&&['ArrowUp','ArrowDown'].includes(key)){
   const index=levels.value.findIndex(level=>level.id===value.value.value),next=levels.value[index+(key==='ArrowDown'?1:-1)];if(next)await change(next.id);
  }
 });
 useVisibleTask$(({cleanup})=>{
  const key=(event:KeyboardEvent)=>{if(!root.value?.contains(event.target as Node)||ignoredKey(event))return;if((event.key==='Escape'&&open.value.value)||(!open.value.value&&['ArrowUp','ArrowDown'].includes(event.key))){event.preventDefault();void keyAction(event.key,`${event.type}:${event.timeStamp}`);}};
  const outside=(event:PointerEvent)=>{if(open.value.value&&event.target instanceof Node&&!root.value?.contains(event.target))void show(false,false);};
  const doc=root.value?.ownerDocument??document;
  doc.addEventListener('keydown',key);doc.addEventListener('pointerdown',outside);cleanup(()=>{doc.removeEventListener('keydown',key);doc.removeEventListener('pointerdown',outside);});
 },{strategy:'document-ready'});
 return <div ref={root} {...owned('resize')} onKeyDown$={event=>{if(ignoredKey(event))return;if((event.key==='Escape'&&open.value.value)||(!open.value.value&&['ArrowUp','ArrowDown'].includes(event.key))){event.preventDefault();return keyAction(event.key,`${event.type}:${event.timeStamp}`);}}}><button ref={trigger} type="button" {...owned('resize','trigger')} aria-expanded={open.value.value} aria-controls={id} onClick$={()=>show(!open.value.value)}>화면크기 <span {...owned('resize','current')}>{levels.value.find(level=>level.id===value.value.value)?.label}</span></button><div id={id} {...owned('resize','list')} hidden={!open.value.value}>{levels.value.map(level=><button key={level.id} type="button" {...owned('resize','option',value.value.value===level.id?'selected':'')} aria-pressed={value.value.value===level.id} onClick$={()=>pick(level.id)}>{level.label}</button>)}{base.value&&<div {...owned('resize','footer')}><button type="button" {...owned('resize','reset')} onClick$={()=>pick(base.value!.id)}>초기화</button></div>}</div></div>;
});
