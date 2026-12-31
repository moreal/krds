import { Show } from 'solid-js';
import { InPageNavigation } from '@unofficial-krds/solid/in-page-navigation';
import type { DocPage } from '../content';
interface Section { id:string; label:string; children:Section[] }
function nested(headings:DocPage['headings']) {
 const sections:Section[]=[];
 for(const heading of headings){
  if(heading.level!==2&&heading.level!==3)continue;
  const section={id:heading.id,label:heading.title,children:[]},parent=sections.at(-1);
  (heading.level===3&&parent?parent.children:sections).push(section);
 }
 return sections;
}
export function PageContents(props:{headings:DocPage['headings']}) {
 const sections=()=>nested(props.headings);
 return <Show when={sections().length}><div class="docs-toc"><InPageNavigation sections={sections()} narrowMode="disclosure" /></div></Show>;
}
