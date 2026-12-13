import{$,sync$,useOnDocument,useSignal,useVisibleTask$,type QRL,type Signal}from '@builder.io/qwik';
import{isServer}from '@builder.io/qwik/build';
export interface NativeFieldSnapshot{value:string;checked:boolean;composing:boolean;sequence?:number;}
export interface NativeFieldEvent{type:string;snapshot:NativeFieldSnapshot;}

export const installFieldCapture=sync$((_:Event,root:HTMLElement)=>{
 const eventsKey=Symbol.for('unofficial-krds.native-field-events'),sequenceKey=Symbol.for('unofficial-krds.native-field-sequence'),orderKey=Symbol.for('unofficial-krds.native-field-order'),disposeKey=Symbol.for('unofficial-krds.native-field-dispose');
 const guarded=root as unknown as Record<symbol,unknown>;
 if(guarded[eventsKey])return;
 guarded[eventsKey]=true;
 const consumes=(target:HTMLInputElement|HTMLTextAreaElement,type:string)=>target instanceof HTMLInputElement&&(target.type==='checkbox'||target.type==='radio')?type==='change':type!=='change';
 const stampSequence=(owner:Record<symbol,unknown>,consumed:boolean)=>{const previous=(owner[sequenceKey] as number|undefined)??0;if(!consumed)return previous;owner[sequenceKey]=previous+1;return previous+1;};
 const capture=(event:Event)=>{
  const target=event.target;
  if(!(target instanceof HTMLInputElement||target instanceof HTMLTextAreaElement))return;
  const owner=target as unknown as Record<symbol,unknown>,snapshots=(owner[eventsKey]??=new WeakMap()) as WeakMap<Event,NativeFieldSnapshot>;
  if(snapshots.has(event))return;
  const consumed=consumes(target,event.type),snapshot:NativeFieldSnapshot={value:target.value,checked:target instanceof HTMLInputElement&&target.checked,composing:(event as InputEvent).isComposing===true,sequence:stampSequence(owner,consumed)};
  snapshots.set(event,snapshot);
  if(consumed)((owner[orderKey]??=[]) as Array<{event:Event;type:string;snapshot:NativeFieldSnapshot}>).push({event,type:event.type,snapshot});
 };
 // Capture on the window so snapshots exist before qwikloader's document-capture dispatch runs an already-resolved handler synchronously.
 // Inside a shadow root `change` is not composed and targets are retargeted, so the window never sees the field: fail loudly instead of guarding silently.
 if(root.getRootNode()!==root.ownerDocument){console.error('[unofficial-krds] Native field event boundary does not support shadow roots; early native input is not ordered or guarded for this field.',root);return;}
 const view=root.ownerDocument.defaultView??window,names=['input','change','compositionstart','compositionend'],scoped=(event:Event)=>{if(event.target instanceof Node&&root.contains(event.target))capture(event);};
 for(const name of names)view.addEventListener(name,scoped,true);
 guarded[disposeKey]=()=>{for(const name of names)view.removeEventListener(name,scoped,true);delete guarded[eventsKey];};
});

export const installResetBarrier=sync$((_:Event,root:HTMLElement)=>{
 const sequenceKey=Symbol.for('unofficial-krds.native-field-sequence'),resetKey=Symbol.for('unofficial-krds.native-field-reset'),doc=root.ownerDocument,installed=doc as unknown as Record<symbol,unknown>;
 if(installed[resetKey])return;
 installed[resetKey]=true;
 doc.addEventListener('reset',event=>{
  const form=event.target;
  if(!(form instanceof HTMLFormElement))return;
  for(const element of Array.from(form.elements)){const owner=element as unknown as Record<symbol,unknown>,sequence=owner[sequenceKey] as number|undefined;if(sequence!==undefined)((owner[resetKey]??=[]) as Array<{sequence:number;event:Event}>).push({sequence,event});}
 },true);
});

export function useFieldBoundary(root:Signal<HTMLElement|undefined>){
 useOnDocument('qinit',installFieldCapture);
 useOnDocument('qinit',installResetBarrier);
 useVisibleTask$(({cleanup})=>{const element=root.value;if(!element)return;const install=new Event('qinit');void installFieldCapture(install,element);void installResetBarrier(install,element);cleanup(()=>disposeFieldBoundary(element));},{strategy:'document-ready'});
}

type FieldOwner=Record<symbol,unknown>;
const eventsKey=Symbol.for('unofficial-krds.native-field-events'),orderKey=Symbol.for('unofficial-krds.native-field-order'),resetKey=Symbol.for('unofficial-krds.native-field-reset'),disposeKey=Symbol.for('unofficial-krds.native-field-dispose'),nativeSequence=Symbol.for('unofficial-krds.native-field-sequence'),processedSequence=Symbol.for('unofficial-krds.native-field-processed');
const owner=(element:HTMLElement)=>element as unknown as FieldOwner;

export function disposeFieldBoundary(root:HTMLElement){const dispose=owner(root)[disposeKey] as (()=>void)|undefined;delete owner(root)[disposeKey];dispose?.();}

function supersededByReset(element:HTMLElement,snapshot:NativeFieldSnapshot):boolean{const sequence=snapshot.sequence;if(sequence===undefined)return false;const barriers=owner(element)[resetKey] as Array<{sequence:number;event:Event}>|undefined;return Boolean(barriers?.some(item=>!item.event.defaultPrevented&&sequence<=item.sequence));}

function eventsUpTo(event:Event,element:HTMLElement):NativeFieldEvent[]{
 const snapshot=(owner(element)[eventsKey] as WeakMap<Event,NativeFieldSnapshot>|undefined)?.get(event);
 if(!snapshot){const field=element as HTMLInputElement;return[{type:event.type,snapshot:{value:field.value,checked:field.checked===true,composing:(event as InputEvent).isComposing===true}}];}
 const order=owner(element)[orderKey] as Array<NativeFieldEvent&{event:Event}>|undefined,index=order?order.findIndex(item=>item.event===event):-1;
 return index<0?[]:order!.splice(0,index+1).map(({type,snapshot})=>({type,snapshot}));
}

export interface FieldRequest{sequence?:number;}
export function takeFieldRequests<T extends object>(event:Event,element:HTMLElement,toRequest:(fieldEvent:NativeFieldEvent)=>T|undefined):(T&FieldRequest)[]{
 const requests:(T&FieldRequest)[]=[];
 for(const fieldEvent of eventsUpTo(event,element)){
  const request=supersededByReset(element,fieldEvent.snapshot)?undefined:toRequest(fieldEvent);
  if(request===undefined)settleField(element,fieldEvent.snapshot.sequence);
  else requests.push({...request,sequence:fieldEvent.snapshot.sequence});
 }
 return requests;
}

export function settleField(element:HTMLElement|undefined,sequence:number|undefined){if(!element||sequence===undefined)return;const field=owner(element) as Record<symbol,number|undefined>;field[processedSequence]=Math.max(field[processedSequence]??0,sequence);}
export function fieldAhead(element:HTMLElement):boolean{const field=owner(element) as Record<symbol,number|undefined>;return(field[nativeSequence]??0)>(field[processedSequence]??0);}
export function settleAllField(element:HTMLElement){const field=owner(element) as Record<symbol,number|undefined>;field[processedSequence]=Math.max(field[processedSequence]??0,field[nativeSequence]??0);}

export interface SerialRequests<T extends FieldRequest>{queued:Signal<T[]>;draining:Signal<boolean>;drain:QRL<()=>Promise<void>>;}
export function useSerialRequests<T extends FieldRequest>(field:Signal<HTMLElement|undefined>,apply:QRL<(request:T)=>unknown>,afterBatch?:QRL<(failed:boolean)=>unknown>):SerialRequests<T>{
 const queued=useSignal<T[]>([]),draining=useSignal(false);
 const drain=$(async()=>{
  if(draining.value)return;
  draining.value=true;
  let failure:unknown;
  try{
   do{
    while(queued.value.length){
     const[request,...rest]=queued.value;
     queued.value=rest;
     try{await apply(request!);}catch(error){failure??=error;}finally{settleField(field.value,request!.sequence);}
    }
    await afterBatch?.(failure!==undefined);
   }while(queued.value.length);
  }finally{draining.value=false;}
  if(failure!==undefined)throw failure;
 });
 return{queued,draining,drain};
}
export function sendRequests<T extends FieldRequest>(requests:SerialRequests<T>,items:T[]):Promise<void>{
 if(items.length)requests.queued.value=[...requests.queued.value,...items];
 return requests.drain();
}

export interface ServerRender<T>{awaitingFirstRun:Signal<boolean>;value:Signal<T>;}
export function useServerRender<T>(value:T):ServerRender<T>{return{awaitingFirstRun:useSignal(isServer),value:useSignal(value)};}
export function skipFirstResumedSync<T>(render:ServerRender<T>,committed:T):boolean{const first=render.awaitingFirstRun.value;render.awaitingFirstRun.value=false;return first&&Object.is(committed,render.value.value);}
