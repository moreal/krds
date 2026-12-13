import {isServer} from '@builder.io/qwik/build';
import {useFieldBoundary,settleField,fieldAhead,settleAllField,sendRequests,skipFirstResumedSync,takeFieldRequests,useSerialRequests,useServerRender,type FieldRequest} from '../../internal/catalog-event-boundary';
import {$,component$,useId,useSignal,useTask$,useVisibleTask$}from '@builder.io/qwik';
import type{RangeSliderContract}from '@unofficial-krds/contracts';
import{afterRender,owned,useField,useReset,type NativeContract}from '../../internal/catalog';
export type RangeSliderProps=NativeContract<RangeSliderContract>;
interface RangeStep extends FieldRequest{value:number;revision:number;generation:number;}
export const RangeSlider=component$<RangeSliderProps>(props=>{const fieldRoot=useSignal<HTMLElement>();useFieldBoundary(fieldRoot);
 const generated=useId(),id=props.id??generated,min=props.min??0,max=props.max??100,step=props.step??10,value=useField<number>(props,'value','defaultValue',min),ref=useSignal<HTMLInputElement>(),revision=useSignal(0),text=useSignal(String(value.value.value)),draft=useSignal(String(value.value.value)),serverRender=useServerRender(value.value.value);
 if(![min,max,step,value.value.value].every(Number.isFinite)||max<=min||step<=0||value.value.value<min||value.value.value>max)throw new TypeError('Range bounds, step and value are invalid');
 // Write-backs skip native steps that lazily loaded handlers have not processed yet; reset forces. The value property is rendered on the server only, so a host re-render after resume cannot write a lagging value over newer native steps.
 const sync=$((force?:boolean)=>{const actual=value.controlled.value?props.value!:value.local.value;draft.value=String(actual);const element=ref.value;if(!element)return;if(force)settleAllField(element);else if(fieldAhead(element))return;if(element.value!==String(actual))element.value=String(actual);});useReset(ref,value.reset,$(()=>sync(true)));
 useTask$(async({track})=>{const next=track(()=>value.value.value),formatter=track(()=>props.valueText$);text.value=formatter?await formatter(next):String(next);});

 const steps=useSerialRequests<RangeStep>(ref,$(async(step:RangeStep)=>{
  const element=ref.value;
  if(!element||props.disabled||!value.alive.value||step.generation!==value.revision.value)return;
  if(!Object.is(step.value,value.controlled.value?props.value!:value.local.value)){if(!value.controlled.value){value.local.value=step.value;settleField(element,step.sequence);if(!fieldAhead(element))element.value=String(step.value);}await props.onValueChange$?.({value:step.value});if(value.controlled.value)await afterRender();}
  settleField(element,step.sequence);if(step.revision===revision.value&&step.generation===value.revision.value&&value.alive.value)await sync();
 }),$(async(failed:boolean)=>{if(failed&&value.alive.value)await sync();}));
 useVisibleTask$(({track})=>{track(()=>value.value.value);if(skipFirstResumedSync(serverRender,value.controlled.value?props.value!:value.local.value))return;if(!steps.draining.value)void sync();},{strategy:'document-ready'});

 return <div ref={fieldRoot} {...owned('range-slider','root',props.disabled?'disabled':'')}><label for={id} {...owned('range-slider','label')}>{props.label}</label><input ref={ref} {...owned('range-slider','control')} type="range" id={id} name={props.name} min={min} max={max} step={step} value={isServer?draft.value:undefined} disabled={props.disabled} required={props.required} aria-invalid={props.invalid||undefined} aria-describedby={[props.helpId,props.invalid?props.errorId:undefined].filter(Boolean).join(' ')||undefined} aria-valuetext={props.valueText$?text.value:undefined} onInput$={async(event,element)=>{await sendRequests(steps,takeFieldRequests(event,element,({snapshot}):RangeStep=>{
   const next=Number(Math.min(props.max??100,Math.max(props.min??0,(props.min??0)+Math.round((Number(snapshot.value)-(props.min??0))/(props.step??10))*(props.step??10))).toFixed(10));
   draft.value=String(next);return{value:next,revision:++revision.value,generation:value.revision.value};
  }));}}/><output for={id} {...owned('range-slider','output')}>{text.value}</output><span {...owned('range-slider','minimum')}>{min}</span><span {...owned('range-slider','maximum')}>{max}</span></div>;
});
