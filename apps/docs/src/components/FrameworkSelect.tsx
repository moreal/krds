import { onSettled } from 'solid-js';
import { NativeSelect } from '@unofficial-krds/solid/native-select';
import type { FrameworkName } from '../content';
import { chooseFramework, frameworkOfThisPage, rememberedFramework, rememberFramework } from '../framework-choice';

export function FrameworkSelect(props:{frameworks:FrameworkName[]}) {
 onSettled(()=>{
  const wanted=new URLSearchParams(location.search).get('framework')??rememberedFramework();
  if(props.frameworks.some(framework=>framework.id===wanted))chooseFramework(wanted!);
 });
 return <div class="docs-framework-select">
  <NativeSelect label="프레임워크" size="medium" value={frameworkOfThisPage()} options={props.frameworks.map(({id,label})=>({value:id,label}))} onValueChange={({value})=>rememberFramework(value)}/>
  <noscript><p>JavaScript를 켜면 다른 프레임워크의 코드로 바꿀 수 있습니다.</p></noscript>
 </div>;
}
