const isCode=node=>node.type==='code';
const linksIn=nodes=>nodes.flatMap(node=>node.type==='link'?[node.href.replace(/\.html$/,'')]:node.children?linksIn(node.children):[]);
function linkInline(nodes,hrefs,linked) {
 return nodes.map(node=>{
  if(node.type==='link')return node;
  if(node.children)return {...node,children:linkInline(node.children,hrefs,linked)};
  const href=isCode(node)?hrefs.get(node.value):undefined;
  if(!href||linked.has(href.replace(/\.html$/,'')))return node;
  linked.add(href.replace(/\.html$/,''));
  return {type:'link',href,children:[node]};
 });
}
export function linkComponentNames(blocks,hrefs) {
 const inline=nodes=>linkInline(nodes,hrefs,new Set(linksIn(nodes)));
 return blocks.map(block=>{
  switch(block.type){
   case 'paragraph': return {...block,children:inline(block.children)};
   case 'list': return {...block,items:block.items.map(item=>({...item,blocks:linkComponentNames(item.blocks,hrefs)}))};
   case 'quote': return {...block,blocks:linkComponentNames(block.blocks,hrefs)};
   case 'frameworks': return {...block,blocks:Object.fromEntries(Object.entries(block.blocks).map(([framework,part])=>[framework,linkComponentNames(part,hrefs)]))};
   default: return block;
  }
 });
}
