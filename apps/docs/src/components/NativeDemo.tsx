import { createSignal, createEffect, onCleanup, onSettled, untrack, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { NativeSelect } from '@unofficial-krds/solid/native-select';
import { Tabs } from '@unofficial-krds/solid/tabs';
import { Button } from '@unofficial-krds/solid/button';
import { Link } from '@unofficial-krds/solid/link';
import type { DemoRegistryEntry } from '../../../../tools/docs-previews/contract';
import { matchesPreviewEvent, type PreviewIdentity } from '../../../../tools/docs-previews/protocol';
import { resolveDemoSelection } from '../demo-selection';
import { clampFrameHeight } from '../demo-frame';
import { NativeDemoSource, type DemoSourceFile } from './NativeDemoSource';
import { frameworkMark } from '../framework-marks';
import { chooseFramework, frameworkOfThisPage, rememberedFramework, rememberFramework } from '../framework-choice';
export type NativeDemoRecord=Omit<DemoRegistryEntry,'artifactSha256'> & {files:DemoSourceFile[]};
const exampleLabels:Record<string,string>={default:'기본',secondary:'보조 버튼'};
export function NativeDemo(props:{name?:string;componentId:string;demos:NativeDemoRecord[]}) {
 const [selection,setSelection]=createSignal(untrack(()=>resolveDemoSelection({records:props.demos})));
 const [mounted,setMounted]=createSignal(false),[generation,setGeneration]=createSignal(0),[status,setStatus]=createSignal('미리보기를 준비하고 있습니다.'),[failed,setFailed]=createSignal(false);
 const announce=(message:string,failure=false)=>{setStatus(message);setFailed(failure);};
 const [nearViewport,setNearViewport]=createSignal(false),[view,setView]=createSignal('preview');
 const first=untrack(selection);let sizedExample='';
 const [height,setHeight]=createSignal(clampFrameHeight(first,first.minHeight)),[url,setUrl]=createSignal('');
 let region:HTMLElement|undefined;let frame:HTMLIFrameElement|undefined;
 let current:PreviewIdentity|undefined;let timer:ReturnType<typeof setTimeout>|undefined;
 const selected=()=>selection();
 onSettled(()=>{
  const initial=resolveDemoSelection({records:props.demos,query:location.search,sessionFramework:rememberedFramework()});setSelection(initial);chooseFramework(initial.framework);setMounted(true);
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setNearViewport(true);observer.disconnect();}},{rootMargin:'300px'});
  if(region)observer.observe(region);
  const receive=(event:MessageEvent)=>{
   if(!current||!frame)return;
   const message=matchesPreviewEvent(event,location.origin,frame.contentWindow,current);if(!message)return;
   if(message.type==='ready'){clearTimeout(timer);announce('미리보기가 준비되었습니다.');}
   if(message.type==='error'){clearTimeout(timer);announce(`미리보기를 불러올 수 없습니다: ${message.message}`,true);}
   if(message.type==='size')setHeight(clampFrameHeight(selected(),message.height));
  };
  window.addEventListener('message',receive);
  return ()=>{observer.disconnect();window.removeEventListener('message',receive);};
 });
 createEffect(()=>({record:selected(),generation:generation(),ready:mounted()&&nearViewport()}),({record,ready})=>{
  clearTimeout(timer);current=undefined;setUrl('');
  if(!ready)return;
  current={version:1,framework:record.framework,componentId:record.componentId,exampleId:record.exampleId,token:crypto.randomUUID().replaceAll('-','')};
  const target=new URL(record.entryUrl,location.origin);for(const [key,value]of Object.entries(current))target.searchParams.set(key,String(value));
  const example=`${record.framework}/${record.exampleId}`,sameExample=example===sizedExample;setHeight(value=>clampFrameHeight(record,sameExample?value:record.minHeight));sizedExample=example;announce('미리보기를 불러오는 중입니다.');setUrl(target.href);
  timer=setTimeout(()=>announce('15초 안에 응답하지 않았습니다. 다시 시도해 주세요.',true),15000);
 });
 createEffect(()=>({framework:frameworkOfThisPage(),ready:mounted()}),({framework,ready})=>{if(ready&&framework!==untrack(selected).framework)change(framework);});
 onCleanup(()=>{clearTimeout(timer);current=undefined;});
 function initialize(){if(!current||!frame?.contentWindow)return;frame.contentWindow.postMessage({...current,type:'init',presentation:{colorMode:matchMedia('(forced-colors: active)').matches?'forced-colors':'light',reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches}},location.origin);}
 function change(framework:string,exampleId=selected().exampleId){const next=resolveDemoSelection({records:props.demos,query:`?framework=${encodeURIComponent(framework)}&example=${encodeURIComponent(exampleId)}`});setSelection(next);rememberFramework(next.framework);const target=new URL(location.href);target.searchParams.set('framework',next.framework);target.searchParams.set('example',next.exampleId);history.replaceState(null,'',target);}
 function skipPreview(){const next=region?.nextElementSibling;if(!(next instanceof HTMLElement))return;next.tabIndex=-1;next.focus();}
 const Preview=()=><>
 <span class="native-demo-skip"><Button size="small" variant="text" onClick={skipPreview}>미리보기 건너뛰기</Button></span><p class={['native-demo-status',{'native-demo-status-failed':failed()}]} role="status" aria-live="polite">{status()}</p>
 <div class="native-demo-frame" style={{'min-height':`${height()}px`}}><Show when={url()} keyed>{src=><iframe ref={frame} src={src} title={props.name?`${selected().label} ${props.name} 미리보기`:`${selected().label} ${props.componentId} ${selected().exampleId} 네이티브 미리보기`} sandbox="allow-forms allow-scripts allow-same-origin" style={{height:`${height()}px`}} onLoad={initialize}/>}</Show></div>
 <noscript><p>미리보기 실행에는 JavaScript가 필요합니다. 아래 코드를 읽거나 전체 화면 링크를 여세요.</p><style>{'.native-demo-views > [role="tabpanel"] { display: block !important; }'}</style></noscript>
 </>;
 const Body=()=><>
 <Show when={props.demos.filter(record=>record.framework===selected().framework).length>1}><NativeSelect label="예시" size="small" value={selected().exampleId} options={props.demos.filter(record=>record.framework===selected().framework).map(record=>({value:record.exampleId,label:exampleLabels[record.exampleId]??record.exampleId}))} onValueChange={({value})=>change(selected().framework,value)} /></Show>
 <div class="native-demo-view"><Tabs class="native-demo-views" aria-label="보기" value={view()} onValueChange={({value})=>setView(value)} items={[{value:'preview',label:'미리보기',content:()=><Preview/>},{value:'code',label:'코드',content:()=><NativeDemoSource files={selected().files}/>}]}/>
 <Show when={view()==='preview'}><div class="native-demo-actions"><Button size="small" variant="tertiary" disabled={!mounted()} onClick={()=>setGeneration(value=>value+1)}>초기화</Button><Link href={selected().entryUrl} label="전체 화면에서 열기"/></div></Show></div>
 </>;
 const frameworks=untrack(()=>[...new Map(props.demos.map(record=>[record.framework,record.label])).entries()]).map(([framework,label])=>({value:framework,name:label,
  label:()=><span class="native-demo-framework"><Show when={frameworkMark(framework)}>{d=><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d()}/></svg>}</Show><span class="native-demo-framework-name">{label}</span></span>,
  content:()=><Show when={selected().framework===framework}><Body/></Show>}));
 return <section class="native-demo" ref={region} aria-label={`${props.name??props.componentId} 예제`}>
 <div class="native-demo-framework-select"><NativeSelect label="프레임워크" value={selected().framework} options={frameworks.map(({value,name})=>({value,label:name}))} disabled={!mounted()} onValueChange={({value})=>change(value)}/></div>
 <Tabs class="native-demo-frameworks" aria-label="프레임워크" value={selected().framework} items={frameworks} onValueChange={({value})=>change(value)}/>
 </section>;
}
