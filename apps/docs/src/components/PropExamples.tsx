import { createSignal, For, onSettled, Show } from 'solid-js';
import { Button } from '@unofficial-krds/solid/button';
import { Modal } from '@unofficial-krds/solid/modal';
import { NativeSelect } from '@unofficial-krds/solid/native-select';
import type { PropCode, PropExample, PropExamplesBlock } from '../content';
import { chooseFramework, frameworkOfThisPage } from '../framework-choice';
import { CodeBlock } from './CodeBlock';
import { DocInline } from './DocInline';

function PropList(props:{props:PropExample['props']}) {
 return <dl class="prop-example-props"><For each={props.props}>{prop=><div>
  <dt><code class="prop-example-name">{prop.name}</code> <Show when={prop.required} fallback={<Show when={prop.defaultValue.length}><span>기본값 <DocInline nodes={prop.defaultValue}/></span></Show>}><span>필수</span></Show></dt>
  <dd><code class="prop-example-type">{prop.type}</code></dd>
  <dd><DocInline nodes={prop.note}/></dd>
 </div>}</For></dl>;
}

const showPartialSelection=(results:HTMLElement)=>{for(const input of results.querySelectorAll<HTMLInputElement>('[data-krds-state~="mixed"] input[type="checkbox"]'))input.indeterminate=true;};
function Results(props:{results:PropExample['results']}) {
 let shown!:HTMLDivElement;
 onSettled(()=>showPartialSelection(shown));
 return <div class="prop-example-results" ref={shown}><For each={props.results}>{result=><figure>
  <figcaption><DocInline nodes={result.label}/></figcaption>
  <div role="img" aria-label={result.spoken}><div inert innerHTML={result.html}/></div>
 </figure>}</For></div>;
}

function ModalResult(props:{example:NonNullable<PropExample['modal']>}) {
 const [open,setOpen]=createSignal(false);
 return <div class="prop-example-results"><figure>
  <figcaption>이 코드의 결과</figcaption>
  <Button onClick={()=>setOpen(true)}>{props.example.opener}</Button>
  <Modal title={props.example.values.title} closeOnOutsideClick={props.example.values.closeOnOutsideClick} open={open()} onOpenChange={details=>setOpen(details.open)}
   actions={props.example.action?<Button onClick={()=>setOpen(false)}>{props.example.action}</Button>:undefined}><p>{props.example.values.children}</p></Modal>
 </figure></div>;
}

export function PropExamples(props:Omit<PropExamplesBlock,'type'>) {
 const label=()=>props.frameworks.find(framework=>framework.id===frameworkOfThisPage())!.label;
 const Code=(code:{of:Record<string,PropCode>;title:string})=><Show when={code.of[frameworkOfThisPage()]} keyed>{shown=>
  <CodeBlock value={shown.copied} language={shown.language} lines={shown.lines} explained={shown.explained} title={code.title}/>}</Show>;
 return <section class="prop-examples" aria-labelledby={props.id}>
  <div class="prop-examples-start"><h2 id={props.id}>{props.title}</h2>
   <NativeSelect label="프레임워크" size="medium" value={frameworkOfThisPage()} options={props.frameworks.map(({id,label})=>({value:id,label}))} onValueChange={({value})=>chooseFramework(value)}/></div>
  <Code of={props.imports} title="가져오기"/>
  <p class="prop-examples-legend">파란 줄이 설명하는 속성입니다. 복사하면 가져오기까지 담긴 전체 파일이 복사됩니다.</p>
  <For each={props.examples}>{example=><section class="prop-example" aria-labelledby={example.id}>
   <div class="prop-example-explanation"><h3 id={example.id}>{example.title}</h3><p><DocInline nodes={example.description}/></p><PropList props={example.props}/></div>
   <div class="prop-example-shown"><Show when={example.modal} fallback={<Results results={example.results}/>}>{modal=><ModalResult example={modal()}/>}</Show><Code of={example.code} title={label()}/></div>
  </section>}</For>
 </section>;
}
