import { For, Show } from 'solid-js';
import { Table } from '@unofficial-krds/solid/table';
import type { DocBlock, DocInline as Inline } from '../content';
import { DocInline } from './DocInline';
type TableBlock=Omit<Extract<DocBlock,{type:'table'}>,'type'>;
const text=(nodes:Inline[]):string=>nodes.map(node=>'value' in node?node.value:node.type==='break'?' ':text(node.children)).join('');
const describesProps=(table:TableBlock)=>table.headers.map(text).join()==='이름,타입,기본값,설명';
const absent='—';

function StackedProps(props:{rows:Inline[][][]}) {
 return <dl class="docs-table-stacked"><For each={props.rows}>{([name,type,initial,description])=><div>
  <dt><DocInline nodes={name!}/> <Show when={text(initial!)!==absent}><span>기본값 <DocInline nodes={initial!}/></span></Show></dt>
  <dd class="docs-table-type"><DocInline nodes={type!}/></dd>
  <dd><DocInline nodes={description!}/></dd>
 </div>}</For></dl>;
}
function StackedRows(props:{headers:Inline[][];rows:Inline[][][]}) {
 return <dl class="docs-table-stacked"><For each={props.rows}>{row=><div>
  <dt><DocInline nodes={row[0]!}/></dt>
  <For each={row.slice(1)}>{(cell,index)=><dd><span><DocInline nodes={props.headers[index()+1]!}/></span> <DocInline nodes={cell}/></dd>}</For>
 </div>}</For></dl>;
}
export function DocTable(props:TableBlock) {
 const columns=()=>props.headers.map((header,index)=>({id:`column-${index}`,label:text(header),kind:'text' as const}));
 const rows=()=>props.rows.map((row,index)=>({id:`row-${index}`,cells:Object.fromEntries(row.map((cell,i)=>[`column-${i}`,text(cell)]))}));
 const alignment=(columnId:string)=>({'text-align':props.align[Number(columnId.slice(7))]??'start'} as const);
 const stacks=()=>props.headers.length>2;
 return <><div class={['docs-table',{'docs-table-wide':stacks()}]}><Table caption={props.caption} columns={columns()} rows={rows()} renderHeader={column=><div style={alignment(column.id)}><DocInline nodes={props.headers[Number(column.id.slice(7))]!} /></div>} renderCell={(row,column)=><div style={alignment(column.id)}><DocInline nodes={props.rows[Number(row.id.slice(4))]![Number(column.id.slice(7))]!} /></div>} /></div>
 <Show when={stacks()}><Show when={describesProps(props)} fallback={<StackedRows headers={props.headers} rows={props.rows}/>}><StackedProps rows={props.rows}/></Show></Show></>;
}
