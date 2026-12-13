import{$,useSignal,useVisibleTask$,type QRL,type Signal}from '@builder.io/qwik';
import{fieldAhead,sendRequests,type FieldRequest,settleAllField,settleField,skipFirstResumedSync,takeFieldRequests,useSerialRequests,useServerRender}from './catalog-event-boundary';
import{useField,useReset}from './catalog';
export interface TextFieldProps{value?:string;defaultValue?:string;disabled?:boolean;readOnly?:boolean;onValueChange$?:QRL<(detail:{value:string})=>unknown>;}
type TextFieldState=ReturnType<typeof useField<string>>;
interface TextEdit extends FieldRequest{raw:string;version:number;}
function committedText(value:TextFieldState,props:TextFieldProps):string{return value.controlled.value?props.value??'':value.local.value;}
export function useTextField(props:TextFieldProps,ref:Signal<HTMLInputElement|HTMLTextAreaElement|undefined>){
 const value=useField<string>(props,'value','defaultValue',''),composing=useSignal(false),revision=useSignal(0),requesting=useSignal(false),serverRender=useServerRender(value.value.value);
 const sync=$((force?:boolean)=>{const input=ref.value;if(!input)return;if(force)settleAllField(input);else if(fieldAhead(input))return;const committed=committedText(value,props);if(!composing.value&&!requesting.value&&input.value!==committed)input.value=committed;});
 useReset(ref,$(async()=>{revision.value++;composing.value=false;await value.reset();}),$(()=>sync(true)));
 const edits=useSerialRequests<TextEdit>(ref,$(async({raw,version,sequence}:TextEdit)=>{
  if(props.disabled||props.readOnly||raw===committedText(value,props))return;
  requesting.value=true;
  if(!value.controlled.value&&version===revision.value)value.local.value=raw;
  try{await props.onValueChange$?.({value:raw});}
  finally{requesting.value=false;settleField(ref.value,sequence);if(version===revision.value)await sync();}
 }));
 useVisibleTask$(({track})=>{track(()=>value.value.value);track(()=>requesting.value);if(skipFirstResumedSync(serverRender,committedText(value,props)))return;void sync();},{strategy:'document-ready'});
 const native=$((event:Event,element:HTMLElement)=>{void sendRequests(edits,takeFieldRequests(event,element,({type,snapshot}):TextEdit|undefined=>{
  if(type==='compositionstart'){composing.value=true;revision.value++;return;}
  if(type==='compositionend'){composing.value=false;return{raw:snapshot.value,version:++revision.value};}
  const version=++revision.value;
  return composing.value||snapshot.composing?undefined:{raw:snapshot.value,version};
 }));});
 return{value,native};
}
