import { mkdir, writeFile, rm, readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { resolve, relative, dirname } from 'node:path';
import { validateRegistry } from '../../../tools/docs-previews/contract.mjs';
import { buildPages, buildSearchRecords, buildNavigation } from './content.mjs';
import { linkComponentNames } from './component-links.mjs';
import { demoFiles, withoutArtifactHash } from './demo-files.mjs';
import { replacePropsProseWithExamples } from './prop-examples.mjs';
import { isPropExample, loadPropExamples } from '../../../tools/docs-previews/prop-examples.mjs';
import { isPatternExample, loadPatternExamples, patternExampleId } from '../../../tools/docs-previews/pattern-examples.mjs';
const site=resolve(import.meta.dirname,'..');
const routesDirectory=resolve(site,'src/pages'); const generatedDirectory=resolve(site,'src/generated');
const pages=await buildPages(site);
const registryPath=resolve(site,'public/demo-registry.json');
let registry=[];try{registry=JSON.parse(await readFile(registryPath,'utf8'));}catch(error){if(error.code!=='ENOENT')throw error;}
const publicSource=url=>resolve(site,'public',url.replace(/^\/krds\//,''));
const readSource=url=>readFileSync(publicSource(url));
validateRegistry(registry,undefined,{readSource});
const catalog=JSON.parse(await readFile(resolve(site,'../../catalog/components.json'),'utf8'));
const componentPages=new Map(catalog.components.filter(component=>component.id!=='splash-screen').map(component=>[`components/${component.id}.md`,component.id]));
const componentGroups={'02':'아이덴티티','03':'탐색','04':'레이아웃 및 표현','05':'액션','06':'선택','07':'피드백','08':'도움','09':'입력','10':'설정','11':'콘텐츠','12':'모바일'};
const componentGroup=component=>{const group=componentGroups[component.canonicalId.split('_')[1]];if(!group)throw new Error(`${component.id}: unknown KRDS component group ${component.canonicalId}`);return group;};
const summaries=JSON.parse(await readFile(resolve(site,'../../catalog/component-summaries.json'),'utf8')).summaries;
const webComponents=catalog.components.filter(component=>component.id!=='splash-screen');
const componentIndex=pages.find(page=>page.sourcePath==='components/index.md');
const componentTable=componentIndex.blocks.findIndex(block=>block.type==='table');
if(componentTable<0)throw new Error('components/index.md: the component table is missing');
componentIndex.blocks[componentTable]={type:'cards',label:'컴포넌트',filterLabel:'유형',items:webComponents.map(component=>({id:component.id,href:`/krds/components/${component.id}.html`,title:component.nameEn,subtitle:component.nameKo,description:summaries[component.id],tag:componentGroup(component)}))};
const searchAliases=new Map(webComponents.map(component=>[`components/${component.id}.md`,[component.nameKo]]));
const publishedTokenFiles=new Map();
const publishTokenFile=async(url,text)=>{if(publishedTokenFiles.has(url)){if(publishedTokenFiles.get(url)!==text)throw new Error(`${url}: inconsistent highlight tokens`);return;}publishedTokenFiles.set(url,text);await writeFile(publicSource(url),text);};
const patterns=loadPatternExamples(resolve(site,'../..'));
const patternPages=new Map(patterns.map(pattern=>[`patterns/${pattern.id}.md`,pattern]));
const nameOf=new Map(webComponents.map(component=>[component.id,component.nameEn]));
const patternIndex=pages.find(page=>page.sourcePath==='patterns/index.md');
const patternTable=patternIndex.blocks.findIndex(block=>block.type==='table');
if(patternTable<0)throw new Error('patterns/index.md: the pattern table is missing');
patternIndex.blocks[patternTable]={type:'patterns',items:patterns.map(({id,title,description,components})=>({id,href:`/krds/patterns/${id}.html`,title,description,components:components.map(component=>nameOf.get(component)).join(', ')}))};
for(const page of pages){
 const pattern=patternPages.get(page.sourcePath),componentId=pattern?.componentId??componentPages.get(page.sourcePath);
 const records=registry.filter(record=>record.componentId===componentId&&(pattern?record.exampleId===patternExampleId(pattern):!isPropExample(record.exampleId)&&!isPatternExample(record.exampleId)));
 if(!componentId||!records.length)continue;
 page.demos=await Promise.all(records.map(async record=>({...withoutArtifactHash(record),files:await demoFiles(record,url=>readFile(publicSource(url)),publishTokenFile)})));
 const title=page.blocks.findIndex(block=>block.type==='heading'&&block.level===1);
 const summary=page.blocks[title+1]?.type==='paragraph'?1:0;
 page.blocks.splice(title+1+summary,0,{type:'demo',componentId,...(pattern?{name:pattern.title}:{})});
}

for(const page of pages){const own=componentPages.get(page.sourcePath);page.blocks=linkComponentNames(page.blocks,new Map(webComponents.filter(component=>component.id!==own).map(component=>[component.exportName,`/krds/components/${component.id}.html`])));}
const searchRecords=buildSearchRecords(pages,searchAliases);
const propExamples=Map.groupBy(loadPropExamples(resolve(site,'../..')),example=>example.componentId);
const documentLayout=await readFile(resolve(site,'src/layouts/Document.astro'),'utf8');
for(const componentId of propExamples.keys())if(!documentLayout.includes(`'@unofficial-krds/styles/${componentId}.css'`))throw new Error(`Document.astro must import ${componentId}.css to show its prop examples`);
for(const page of pages){const examples=propExamples.get(componentPages.get(page.sourcePath));if(examples)page.blocks=await replacePropsProseWithExamples(page.blocks,examples);}

const routes=pages.map(page=>({sourcePath:page.sourcePath,outputPath:page.outputPath,title:page.title}));
routes.push({sourcePath:'public/_legal/index.html',outputPath:'_legal/index.html',title:'Source and license notices',kind:'static'});
routes.sort((a,b)=>a.outputPath.localeCompare(b.outputPath,'en'));
await rm(routesDirectory,{recursive:true,force:true});await mkdir(generatedDirectory,{recursive:true});
await writeFile(resolve(generatedDirectory,'pages.json'),JSON.stringify(pages)+'\n');
const navigation=buildNavigation(pages);
await writeFile(resolve(generatedDirectory,'navigation.json'),JSON.stringify(navigation)+'\n');
await writeFile(resolve(generatedDirectory,'routes.json'),JSON.stringify(routes,null,2)+'\n');
await writeFile(resolve(generatedDirectory,'route-map.json'),JSON.stringify(Object.fromEntries(pages.filter(page=>page.sourcePath).map(page=>[page.sourcePath,page.route])),null,2)+'\n');
await writeFile(resolve(site,'public/search-index.json'),JSON.stringify(searchRecords)+'\n');
for(const page of pages){
 const file=resolve(routesDirectory,page.outputPath.replace(/\.html$/,'.astro'));
 const from=path=>{const value=relative(dirname(file),path).replaceAll('\\','/');return JSON.stringify(value.startsWith('.')?value:'./'+value);};
 await mkdir(dirname(file),{recursive:true});
 await writeFile(file,`---\nimport Document from ${from(resolve(site,'src/layouts/Document.astro'))};\nimport pages from ${from(resolve(generatedDirectory,'pages.json'))};\nimport type { DocPage } from ${from(resolve(site,'src/content'))};\nconst page = pages.find(page => page.outputPath === ${JSON.stringify(page.outputPath)}) as DocPage;\n---\n<Document page={page} />\n`);
}
console.log(`Generated ${routes.length} original route records, ${pages.length} typed documents and local search records.`);
