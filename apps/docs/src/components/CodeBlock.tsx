import { createSignal, onSettled, For, Show } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import type { CodeToken } from '../content';
const Tokens=(props:{line:CodeToken[]})=><For each={props.line}>{token=><Show when={token.c} fallback={token.t}>{color=><span style={{color:color()}}>{token.t}</span>}</Show>}</For>;
const indentOf=(line:CodeToken[])=>line.map(token=>token.t).join('').search(/\S|$/);
function Lines(props:{lines:CodeToken[][];explained?:number[]}) {
 return <For each={props.lines}>{(line,index)=>{
  const shown=()=><><Tokens line={line}/>{index()<props.lines.length-1?'\n':''}</>,style=()=>({'--docs-code-indent':indentOf(line)});
  return <Show when={props.explained?.includes(index())} fallback={<span class="docs-code-line" style={style()}>{shown()}</span>}><mark class="docs-code-line" style={style()}>{shown()}</mark></Show>;
 }}</For>;
}
export function CodeBlock(props: { value: string; language: string; lines?: CodeToken[][]; explained?: number[]; title?: string }) {
 const [ready,setReady]=createSignal(false); const [status,setStatus]=createSignal('');
 onSettled(()=>{setReady(true);});
 async function copy() { try { await navigator.clipboard.writeText(props.value); setStatus('코드를 복사했습니다.'); } catch { setStatus('코드를 복사할 수 없습니다. 코드 영역에서 직접 선택해 주세요.'); } }
 return <div class="docs-code" data-language={props.language || undefined}><div class="docs-code-actions"><Show when={props.title}><span class="docs-code-title">{props.title}</span></Show><Button size="small" variant="tertiary" disabled={!ready()} onClick={copy}>코드 복사</Button><span role="status">{status()}</span></div><pre tabindex={0} aria-label={`${props.title ?? (props.language || 'text')} 코드`}><code><Show when={props.lines} fallback={<span class="docs-code-plain">{props.value}</span>}>{lines=><Lines lines={lines()} explained={props.explained}/>}</Show></code></pre></div>;
}
