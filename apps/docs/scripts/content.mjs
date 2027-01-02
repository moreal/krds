import { loadPatternExamples } from '../../../tools/docs-previews/pattern-examples.mjs';
import { readFileSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, relative } from 'node:path';
import { marked } from 'marked';
/** @typedef {import('../src/content.ts').DocPage} DocPage */
const excluded = new Set(['node_modules', 'dist', 'src', 'public', '.astro', '.vitepress', 'tests', 'compiler-checkpoints']);
import { docUrl, decodeEntities as decode } from '../src/urls.ts';
import { highlight } from './highlight.mjs';
import { slugify } from './slugify.mjs';
import { frameworks } from '../../../tools/docs-previews/contract.mjs';
import { frameworkLabels } from '../../../tools/docs-previews/assemble.mjs';
import { unsectioned } from '../src/search.ts';
export { docUrl } from '../src/urls.ts';
export { slugify };
export const inlineText = nodes => nodes.map(node => node.type === 'break' ? '\n' : 'value' in node ? node.value : inlineText(node.children)).join('');
const blockText = blocks => blocks.map(block => block.type === 'paragraph' || block.type === 'heading' ? inlineText(block.children) : block.type === 'code' ? block.value : block.type === 'list' ? block.items.map(item => blockText(item.blocks)).join('\n') : block.type === 'table' ? [...block.headers, ...block.rows.flat()].map(inlineText).join(' ') : block.type === 'quote' ? blockText(block.blocks) : block.type === 'frameworks' ? [...new Set(Object.values(block.blocks).flatMap(blocks => blockText(blocks).split('\n')))].join('\n') : block.type === 'cards' ? block.items.map(item => `${item.title} ${item.subtitle} ${item.description}`).join('\n') : '').join('\n');
/** @returns {DocPage} */
export function parseDocument(markdown, sourcePath) {
 const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
 const body = frontmatter ? markdown.slice(frontmatter[0].length) : markdown;
 const metadata = Object.fromEntries((frontmatter?.[1] ?? '').split('\n').filter(line => /^\w+:/.test(line)).map(line => { const i=line.indexOf(':');return [line.slice(0,i),line.slice(i+1).trim().replace(/^(['"])(.*)\1$/, '$2')]; }));
 const headings = []; const slugs = new Set(); const captions = new Map(); let itemNumber = 0;
 const tableCaption = title => { const n=(captions.get(title)??0)+1; captions.set(title,n); return n===1?title:`${title} (${n})`; };
 const fail = (raw, reason) => { const offset = markdown.indexOf(raw); const line=markdown.slice(0,Math.max(0,offset)).split('\n').length; throw new Error(`${sourcePath}:${line}: Unsupported ${reason}`); };
 const inline = tokens => {
  const roots=[]; const stack=[{children: roots,tag: null}];
  for(const token of tokens) {
   const target=()=>stack.at(-1).children;
   switch(token.type){
    case 'text': if(token.tokens) target().push(...inline(token.tokens)); else target().push({type:'text',value:decode(token.text)}); break;
    case 'escape': target().push({type:'text',value:token.text}); break;
    case 'codespan': target().push({type:'code',value:token.text}); break;
    case 'br': target().push({type:'break'}); break;
    case 'strong': case 'em': case 'del': target().push({type:token.type,children:inline(token.tokens)}); break;
    case 'link': target().push({type:'link',href:docUrl(token.href,sourcePath),...(token.title?{title:decode(token.title)}:{}),children:inline(token.tokens)});break;
    case 'html': {
     const raw=token.raw.trim();
     if(/^<br\s*\/?\s*>$/i.test(raw)){target().push({type:'break'});break;}
     const end=raw.match(/^<\/(a|strong|b|em|i|del|s|code|kbd|sub|sup|mark|abbr)\s*>$/i);
     if(end){if(stack.length===1||stack.at(-1).tag!==end[1].toLowerCase())fail(token.raw,'unbalanced inline HTML');stack.pop();break;}
     const open=raw.match(/^<(a|strong|b|em|i|del|s|code|kbd|sub|sup|mark|abbr)((?:\s+[\s\S]*)?)>$/i);
     if(!open)fail(token.raw,'inline HTML');
     const tag=open[1].toLowerCase(); const attrs={}; let rest=open[2];
     while(rest.trim()) {const attr=rest.match(/^\s+([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/i);if(!attr)fail(token.raw,'HTML attributes');const name=attr[1].toLowerCase();if(!['href','target','title','rel'].includes(name)||tag!=='a'&&name!=='title'||name in attrs)fail(token.raw,'HTML attributes');attrs[name]=decode(attr[2]??attr[3]);rest=rest.slice(attr[0].length);}
     if(tag==='a'&&(!attrs.href||attrs.target&&!['_self','_blank'].includes(attrs.target)))fail(token.raw,'anchor attributes');
     const type={a:'link',b:'strong',i:'em',s:'del',code:'code'}[tag]??tag;
     const node=type==='link'?{type,href:docUrl(attrs.href,sourcePath),...(attrs.target?{target:attrs.target}:{}),...(attrs.rel?{rel:attrs.rel}:{}),...(attrs.title?{title:attrs.title}:{}),children:[]}:{type,...(attrs.title?{title:attrs.title}:{}),children:[]};
     target().push(node); stack.push({tag,children:node.children,node});break;
    }
    default: fail(token.raw,`inline node ${token.type}`);
   }
  }
  if(stack.length!==1)fail(body,'unclosed inline HTML');
  const normalize = nodes => nodes.map(node => node.type==='code'&&node.children?{type:'code',value:inlineText(normalize(node.children))}:node.children?{...node,children:normalize(node.children)}:node);
  return normalize(roots);
 };
 const marker = token => token.type==='html'?token.raw.trim().match(/^<!-- (framework-select|\/?frameworks)(?: ([a-z]+))? -->$/):null;
 const renamed = (markdownPart, from, to) => markdownPart.replaceAll(from,to).replaceAll(frameworkLabels[from],frameworkLabels[to]);
 const perFramework = (tokens, written) => {
  const raw=tokens.map(token=>token.raw).join('');
  if(written)return Object.fromEntries(frameworks.map(id=>[id,blocks(marked.lexer(renamed(raw,written,id),{gfm:true}))]));
  const found={};let current;
  for(const token of tokens){
   const label=token.type==='paragraph'&&token.tokens[0].type==='strong'?token.tokens[0].text:undefined,id=frameworks.find(framework=>frameworkLabels[framework]===label);
   if(!id){if(token.type==='space')continue;if(!current)fail(token.raw,'content before the first framework name');current.push(...blocks([token]));continue;}
   if(found[id])fail(token.raw,`second ${label} part`);
   current=found[id]=[];const rest=token.raw.replace(/^\*\*[^*]+\*\*\.?\s*/,'').trim();
   if(rest)current.push(...blocks(marked.lexer(rest,{gfm:true})));
  }
  const missing=frameworks.filter(id=>!found[id]?.length);if(missing.length)fail(raw,`framework part without ${missing.join(', ')}`);
  return found;
 };
 const withFrameworkParts = tokens => {
  const result=[];
  for(let index=0;index<tokens.length;index++){
   const found=marker(tokens[index]);
   if(!found){result.push(...blocks([tokens[index]]));continue;}
   if(found[1]==='framework-select'){result.push({type:'framework-select',frameworks:frameworks.map(id=>({id,label:frameworkLabels[id]})).sort((a,b)=>a.label.localeCompare(b.label,'en'))});continue;}
   const end=tokens.findIndex((token,at)=>at>index&&marker(token)?.[1]==='/frameworks');
   if(found[1]!=='frameworks'||end<0||found[2]&&!frameworks.includes(found[2]))fail(tokens[index].raw,'framework marker');
   result.push({type:'frameworks',blocks:perFramework(tokens.slice(index+1,end),found[2])});index=end;
  }
  return result;
 };
 const blocks = tokens => tokens.flatMap(token => {
  switch(token.type){
   case 'space': case 'def': return [];
   case 'heading': {
    const explicit=token.text.match(/^(.*?)\s*\{#([^\s{}]+)\}\s*$/s);
    const children=inline(explicit?marked.Lexer.lexInline(explicit[1]):token.tokens);const title=inlineText(children);
    let id;
    if(explicit){id=explicit[2];if(slugs.has(id))fail(token.raw,`duplicate heading anchor {#${id}}`);}
    else{const slug=slugify(title);id=slug;let n=1;while(slugs.has(id))id=`${slug}-${n++}`;}
    slugs.add(id);headings.push({id,title,level:token.depth});return [{type:'heading',level:token.depth,id,children}]; }
   case 'paragraph': case 'text': return [{type:'paragraph',children:inline(token.tokens??marked.Lexer.lexInline(token.text))}];
   case 'code': { const language=token.lang??''; const value=token.text.replace(/^\t+/gm,tabs=>'  '.repeat(tabs.length)),lines=highlight(value,language); return [{type:'code',language,value,...(lines?{lines}:{})}]; }
   case 'list': return [{type:'list',ordered:token.ordered,start:typeof token.start==='number'?token.start:1,items:token.items.map(item=>{if(item.task)fail(item.raw,'task list');return {id:`item-${++itemNumber}`,blocks:blocks(item.tokens)};})}];
   case 'table': return [{type:'table',caption:tableCaption(headings.at(-1)?.title??metadata.title??sourcePath),headers:token.header.map(cell=>inline(cell.tokens)),rows:token.rows.map(row=>row.map(cell=>inline(cell.tokens))),align:token.align}];
   case 'blockquote': return [{type:'quote',blocks:blocks(token.tokens)}];
   case 'hr': return [{type:'rule'}];
   case 'html': if(sourcePath==='index.md'&&token.raw.trim()==='<HomeIntro />'){headings.push({id:'home-title',title:'Unofficial KRDS 익숙한 디자인을, 나의 프레임워크로.',level:1},{id:'example-title',title:'문서 안에서 만나는 Solid 컴포넌트',level:2});return [{type:'home'}];}return [{type:'paragraph',children:inline(marked.Lexer.lexInline(token.raw))}];
   default: fail(token.raw,`block node ${token.type}`);
  }
 });
 const parsed=withFrameworkParts(marked.lexer(body,{gfm:true}));
 const title=headings.find(h=>h.level===1)?.title??metadata.title??'Unofficial KRDS';
 const outputPath=sourcePath.replace(/\.md$/,'.html');const route=docUrl('/'+outputPath,sourcePath);
 return {sourcePath,outputPath,route,title,lang:'ko-KR',blocks:parsed,headings,breadcrumbs:[],currentId:sourcePath};
}
const componentIds=JSON.parse(readFileSync(resolve(import.meta.dirname,'../../../catalog/components.json'),'utf8')).components.map(component=>component.id);
const readingOrder={components:componentIds.map(id=>`components/${id}.md`),patterns:loadPatternExamples(resolve(import.meta.dirname,'../../..')).map(pattern=>`patterns/${pattern.id}.md`),'getting-started':['getting-started/installation.md','getting-started/styling.md','getting-started/forms.md','getting-started/locale-dates.md','getting-started/ssr-portals.md']};
const sections=[['getting-started','빠른 시작','getting-started/installation.md'],['components','컴포넌트','components/index.md'],['patterns','패턴','patterns/index.md'],['compatibility','호환성','compatibility/index.md'],['legal','출처와 권리','legal/index.md']];
const listedUnder={'patterns/sources.md':'legal'};
const sectionOf=path=>listedUnder[path]??path?.split('/')[0];
export function buildNavigation(pages) {
 return sections.map(([section,label,landing])=>{
  const members=pages.filter(page=>sectionOf(page.sourcePath)===section);
  const first=members.find(page=>page.sourcePath===landing);
  if(!first)throw new Error(`Missing navigation landing page: ${landing}`);
  const rank=page=>{const index=(readingOrder[section]??[]).indexOf(page.sourcePath);return index<0?Infinity:index;};
  const ordered=[first,...members.filter(page=>page!==first).sort((x,y)=>rank(x)-rank(y)||x.title.localeCompare(y.title,'en'))];
  if(ordered.length===1)return {id:first.currentId,label,href:first.route};
  return {id:section,label,href:first.route,children:ordered.map(page=>({id:page.currentId,label:page.title,href:page.route}))};
 });
}
/** @returns {Promise<DocPage[]>} */
export async function buildPages(root) {
 async function files(directory){return (await Promise.all((await readdir(directory,{withFileTypes:true})).filter(e=>!excluded.has(e.name)).map(e=>e.isDirectory()?files(resolve(directory,e.name)):e.name.endsWith('.md')&&!(directory===root&&e.name==='README.md')?[resolve(directory,e.name)]:[]))).flat();}
 const pages=await Promise.all((await files(root)).sort().map(async file=>parseDocument(await readFile(file,'utf8'),relative(root,file).replaceAll('\\','/'))));
 pages.push({sourcePath:null,outputPath:'404.html',route:'/krds/404.html',title:'페이지를 찾을 수 없습니다',lang:'ko-KR',blocks:[{type:'heading',level:1,id:'page-not-found',children:[{type:'text',value:'페이지를 찾을 수 없습니다'}]},{type:'paragraph',children:[{type:'text',value:'주소가 바뀌었거나 잘못 입력되었을 수 있습니다.'}]},{type:'lost'}],headings:[{id:'page-not-found',title:'페이지를 찾을 수 없습니다',level:1}],breadcrumbs:[],currentId:'404'});
 pages.sort((a,b)=>a.outputPath.localeCompare(b.outputPath,'en'));
 const navigation=buildNavigation(pages);
 for(const page of pages){const group=navigation.find(item=>item.children?.some(child=>child.id===page.currentId));const siblings=group?.children??[];const index=siblings.findIndex(child=>child.id===page.currentId);const nav=p=>p;page.breadcrumbs=[{id:'home',label:'홈',href:'/krds/'},...(group?[{id:group.id,label:group.label,href:group.href}]:[])];if(index>0)page.previous=nav(siblings[index-1]);if(index>=0&&index<siblings.length-1)page.next=nav(siblings[index+1]);}
 return pages;
}
/**
 * @param {Map<string,string[]>} aliases
 * @returns {import('../src/content.ts').SearchRecord[]}
 */
export function buildSearchRecords(pages,aliases=new Map()) {
 return pages.flatMap(page=>{
  const common={title:page.title,aliases:aliases.get(page.sourcePath)??[],section:sections.find(([id])=>sectionOf(page.sourcePath)===id)?.[1]??unsectioned,lang:page.lang};
  const result=[{id:page.currentId,href:page.route,heading:'',text:blockText(page.blocks),...common}];
  page.headings.forEach(heading=>{const start=page.blocks.findIndex(b=>b.type==='heading'&&b.id===heading.id);const end=page.blocks.findIndex((b,i)=>i>start&&b.type==='heading');result.push({id:`${page.currentId}#${heading.id}`,href:`${page.route}#${heading.id}`,heading:heading.title,text:blockText(page.blocks.slice(start,end<0?undefined:end)),...common});});return result;
 });
}
