import { NativeDemo, type NativeDemoRecord } from './NativeDemo';
import { For, Show } from 'solid-js';
import { TextList } from '@unofficial-krds/solid/text-list';
import { HomeIntro } from './HomeIntro';
import { DocCards } from './DocCards';
import { PatternCards } from './PatternCards';
import { LostPage } from './LostPage';
import { DocTable } from './DocTable';
import type { DocBlock } from '../content';
import { DocInline } from './DocInline';
import { PropExamples } from './PropExamples';
import { CodeBlock } from './CodeBlock';
import { FrameworkSelect } from './FrameworkSelect';
import { frameworkOfThisPage } from '../framework-choice';
export function DocBlocks(props: { blocks: DocBlock[]; demos?: NativeDemoRecord[]; listDepth?: number }) {
 return <For each={props.blocks}>{block=>{
  switch(block.type){
   case 'demo': return <NativeDemo componentId={block.componentId} name={block.name} demos={props.demos??[]} />;
   case 'prop-examples': return <PropExamples {...block} />;
   case 'framework-select': return <FrameworkSelect frameworks={block.frameworks} />;
   case 'frameworks': return <Show when={block.blocks[frameworkOfThisPage()]} keyed>{blocks=><DocBlocks blocks={blocks} />}</Show>;
   case 'heading': {
    const children=<DocInline nodes={block.children} />;
    switch(block.level){case 1:return <h1 id={block.id}>{children}</h1>;case 2:return <h2 id={block.id}>{children}</h2>;case 3:return <h3 id={block.id}>{children}</h3>;case 4:return <h4 id={block.id}>{children}</h4>;case 5:return <h5 id={block.id}>{children}</h5>;default:return <h6 id={block.id}>{children}</h6>;}
   }
   case 'paragraph': return <p><DocInline nodes={block.children} /></p>;
   case 'code': return <CodeBlock value={block.value} language={block.language} lines={block.lines} />;
   case 'quote': return <blockquote><DocBlocks blocks={block.blocks} listDepth={props.listDepth} /></blockquote>;
   case 'rule': return <hr />;
   case 'list': {
    const items=block.items.map(item=>({id:item.id,content:''}));
    const lookup=new Map(block.items.map(item=>[item.id,item.blocks]));
    return <TextList {...(block.ordered?{ordered:true as const,start:block.start}:{marker:(['dot','hollow','dash'] as const)[(props.listDepth??0)%3]})} items={items} renderItem={item=><DocBlocks blocks={lookup.get(item.id)!} listDepth={(props.listDepth??0)+1} />} />;
   }
   case 'table': return <DocTable {...block} />;
   case 'patterns': return <PatternCards items={block.items} />;
   case 'lost': return <LostPage />;
   case 'home': return <HomeIntro />;
   case 'cards': return <DocCards label={block.label} filterLabel={block.filterLabel} items={block.items} />;
  }
 }}</For>;
}
