import { Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { DocBlock, DocPage } from '../content';
import { DocBlocks } from './DocBlocks';
function summarized(blocks: DocBlock[]) {
 const title=blocks.findIndex(block=>block.type==='heading'&&block.level===1);
 if(title<0)return {lead:[] as DocBlock[],summary:[] as DocBlock[],rest:blocks};
 let end=title+1;while(blocks[end]?.type==='paragraph')end++;
 return {lead:blocks.slice(0,title+1),summary:blocks.slice(title+1,end),rest:blocks.slice(end)};
}
export function DocArticle(props: { page: DocPage; contents?: JSX.Element }) {
 const parts=()=>summarized(props.page.blocks);
 return <article class="docs-article" lang={props.page.lang}>
  <div class="docs-opening"><DocBlocks blocks={parts().lead} demos={props.page.demos} />
  <Show when={parts().summary.length}><div class="docs-summary"><DocBlocks blocks={parts().summary} /></div></Show></div>
  {props.contents}
  <div class="docs-content"><DocBlocks blocks={parts().rest} demos={props.page.demos} /></div>
 </article>;
}
