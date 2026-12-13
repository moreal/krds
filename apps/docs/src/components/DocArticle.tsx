import { Show } from 'solid-js';
import type { DocBlock, DocPage } from '../content';
import { DocBlocks } from './DocBlocks';
/** The paragraphs right under the page title say what the page is about; they are set apart as its summary. */
function summarized(blocks: DocBlock[]) {
 const title=blocks.findIndex(block=>block.type==='heading'&&block.level===1);
 if(title<0)return {lead:[] as DocBlock[],summary:[] as DocBlock[],rest:blocks};
 let end=title+1;while(blocks[end]?.type==='paragraph')end++;
 return {lead:blocks.slice(0,title+1),summary:blocks.slice(title+1,end),rest:blocks.slice(end)};
}
export function DocArticle(props: { page: DocPage }) {
 const parts=()=>summarized(props.page.blocks);
 return <article class="docs-article" lang={props.page.lang}>
  <DocBlocks blocks={parts().lead} demos={props.page.demos} />
  <Show when={parts().summary.length}><div class="docs-summary"><DocBlocks blocks={parts().summary} /></div></Show>
  <DocBlocks blocks={parts().rest} demos={props.page.demos} />
 </article>;
}
