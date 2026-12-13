import { createSignal, onSettled } from 'solid-js';
import { NativeSelect } from '@unofficial-krds/solid/native-select';
import { StructuredList } from '@unofficial-krds/solid/structured-list';
import type { DocCard } from '../content';
const everything='';
export function DocCards(props:{label:string;filterLabel:string;items:DocCard[]}) {
 const [ready,setReady]=createSignal(false),[tag,setTag]=createSignal(everything);
 onSettled(()=>{setReady(true);});
 const options=()=>[{value:everything,label:'전체'},...[...new Set(props.items.map(item=>item.tag))].map(value=>({value,label:value}))];
 const shown=()=>props.items.filter(item=>tag()===everything||item.tag===tag()).map(item=>({id:item.id,title:item.title,href:item.href,metadata:[{label:'한국어 이름',value:item.subtitle},{label:'설명',value:item.description}],tags:[item.tag]}));
 return <section class="docs-cards" aria-label={`${props.label} 목록`}>
  <div class="docs-cards-bar"><p role="status">총 <strong>{shown().length}</strong>건</p><NativeSelect label={props.filterLabel} size="small" options={options()} value={tag()} onValueChange={({value})=>setTag(value)} disabled={!ready()} /></div>
  <StructuredList items={shown()} />
 </section>;
}
