import { createSignal, For, onSettled } from 'solid-js';
import { NativeSelect } from '@unofficial-krds/solid/native-select';
import { StructuredList } from '@unofficial-krds/solid/structured-list';
import type { DocCard } from '../content';
const everything='';
export function DocCards(props:{label:string;filterLabel:string;items:DocCard[]}) {
 const [ready,setReady]=createSignal(false),[tag,setTag]=createSignal(everything);
 onSettled(()=>{setReady(true);});
 const options=()=>[{value:everything,label:'전체'},...[...new Set(props.items.map(item=>item.tag))].map(value=>({value,label:value}))];
 const shown=()=>props.items.filter(item=>tag()===everything||item.tag===tag());
 const columns=[{id:'koreanName',label:'한국어 이름'},{id:'description',label:'설명'}] as const;
 const groups=()=>[...new Set(shown().map(item=>item.tag))].map(name=>({name,items:shown().filter(item=>item.tag===name).map(item=>({id:item.id,title:item.title,href:item.href,metadata: { koreanName: item.subtitle, description: item.description },tags:[item.tag]}))}));
 return <section class="docs-cards" aria-label={`${props.label} 목록`}>
  <div class="docs-cards-bar"><p role="status">총 <strong>{shown().length}</strong>건</p><NativeSelect label={props.filterLabel} size="small" options={options()} value={tag()} onValueChange={({value})=>setTag(value)} disabled={!ready()} /></div>
  <div class="docs-cards-groups"><For each={groups()} keyed={group=>group.name}>{group=><div class="docs-cards-group"><h2>{group().name} <span>{group().items.length}</span></h2><StructuredList columns={columns} items={group().items} /></div>}</For></div>
 </section>;
}
