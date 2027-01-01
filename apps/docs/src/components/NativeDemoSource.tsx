import { createSignal, Show } from 'solid-js';
import { Link } from '@unofficial-krds/solid/link';
import { Disclosure } from '@unofficial-krds/solid/disclosure';
import { CodeBlock } from './CodeBlock';
import { joinedExcerpts, shownSource, tokensSpellingExactly, type DemoSourceFile } from '../demo-source-view';
import type { CodeToken } from '../content';
export type { DemoSourceFile } from '../demo-source-view';
const publishedTokensOrNothing=(url?:string):Promise<unknown>=>url?fetch(url).then(response=>response.ok?response.json():undefined).catch(()=>undefined):Promise.resolve(undefined);
async function digest(text:string){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return [...new Uint8Array(bytes)].map(byte=>byte.toString(16).padStart(2,'0')).join('');}
function FullFile(props:{file:DemoSourceFile}) {
 const [value,setValue]=createSignal<string>(),[lines,setLines]=createSignal<CodeToken[][]>(),[status,setStatus]=createSignal('');
 async function load(){
  if(value()!==undefined)return;setStatus('전체 파일을 불러오는 중입니다.');
  try{const response=await fetch(props.file.downloadUrl);if(!response.ok)throw new Error(String(response.status));const text=await response.text();if(await digest(text)!==props.file.sha256)throw new Error('hash');setLines(tokensSpellingExactly(text,await publishedTokensOrNothing(props.file.tokensUrl)));setValue(text);setStatus('');}
  catch{setStatus('전체 파일을 불러올 수 없습니다. 원본 소스 다운로드 링크를 이용해 주세요.');}
 }
 return <Disclosure label="전체 파일 보기" contentId={`native-demo-full-${props.file.path.replace(/[^A-Za-z0-9]+/g,'-')}`} onOpenChange={({open})=>{if(open)void load();}}>
  <Show when={value()!==undefined} fallback={<p role="status">{status()}</p>}><CodeBlock value={value()!} language={props.file.language} lines={lines()} title={props.file.path.split('/').at(-1)}/></Show>
 </Disclosure>;
}
export function NativeDemoSource(props:{files:DemoSourceFile[]}) {
 const selected=()=>shownSource(props.files),excerpts=()=>joinedExcerpts(selected()?.excerpts??[]);
 return <section class="native-demo-source" aria-label="예시 소스"><Show when={selected()} keyed>{file=><>
 <Show when={file.excerpts?.length} fallback={<CodeBlock value={file.value??''} language={file.language} lines={file.lines} title={file.path.split('/').at(-1)}/>}>
  <CodeBlock value={excerpts().value} language={file.language} lines={excerpts().lines} title={file.symbolOrBranch}/>
  <FullFile file={file}/>
 </Show>
 <p class="native-demo-download"><Link href={file.downloadUrl} label="원본 소스 다운로드" /></p>
 </>}</Show></section>;
}
