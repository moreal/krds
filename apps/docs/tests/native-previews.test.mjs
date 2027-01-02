import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDemoSelection } from '../src/demo-selection.ts';
const records=['solid','react'].flatMap(framework=>['default','secondary'].map(exampleId=>({framework,exampleId,status:'playable'})));
test('allowlisted query wins, Solid default and invalid values stay safe',()=>{
 assert.equal(resolveDemoSelection({records}).framework,'solid');
 assert.equal(resolveDemoSelection({records,query:'?framework=react',sessionFramework:'solid'}).framework,'react');
 assert.equal(resolveDemoSelection({records,query:'?framework=bogus',sessionFramework:'react'}).framework,'react');
 assert.equal(resolveDemoSelection({records:records.filter(r=>r.framework==='solid'||r.exampleId==='default'),query:'?framework=react&example=secondary'}).exampleId,'default');
});
import {matchesPreviewEvent} from '../../../tools/docs-previews/protocol.ts';
import {readFile} from 'node:fs/promises';
const identity={version:1,framework:'react',componentId:'button',exampleId:'default',token:'abcdefghijklmnop'};
test('transport rejects wrong origin, source, token, stale identities and extra fields',()=>{
 const source={};const event={origin:'https://docs.test',source,data:{...identity,type:'ready'}};
 assert.ok(matchesPreviewEvent(event,event.origin,source,identity));
 assert.equal(matchesPreviewEvent({...event,origin:'https://evil.test'},event.origin,source,identity),null);
 assert.equal(matchesPreviewEvent({...event,source:{}},event.origin,source,identity),null);
 for(const patch of [{token:'ponmlkjihgfedcba'},{framework:'solid'},{componentId:'modal'},{extra:true}])assert.equal(matchesPreviewEvent({...event,data:{...event.data,...patch}},event.origin,source,identity),null);
});
test('typed demo block and page-scoped validated source join are explicit',async()=>{
 const generator=await readFile(new URL('../scripts/generate-routes.mjs',import.meta.url),'utf8');
 assert.match(generator,/validateRegistry\(registry,undefined,\{readSource\}\)/);assert.match(generator,/componentPages\.get\(page.sourcePath\)/);
 const join=await readFile(new URL('../scripts/demo-files.mjs',import.meta.url),'utf8');assert.match(join,/sha256\(bytes\)!==expected/);
 const page=JSON.parse(await readFile(new URL('../src/generated/pages.json',import.meta.url))).find(page=>page.sourcePath==='components/button.md');
 assert.equal(page.blocks.filter(block=>block.type==='demo').length,1);
 assert.deepEqual(page.headings.map(heading=>heading.id),page.blocks.flatMap(block=>block.type==='heading'?[block.id]:block.type==='prop-examples'?[block.id,...block.examples.map(example=>example.id)]:[]));
 assert.equal(page.blocks[2].type,'demo');assert.equal(new Set(page.headings.map(heading=>heading.id)).size,page.headings.length);
});
test('pages carry what the demo shell uses, not the build identity of every framework',async()=>{
 const pages=JSON.parse(await readFile(new URL('../src/generated/pages.json',import.meta.url))).filter(page=>page.demos?.length);
 assert.ok(pages.length>=54);
 for(const page of pages)for(const demo of page.demos){assert.equal(Object.hasOwn(demo,'artifactSha256'),false,`${page.sourcePath} ${demo.framework}`);for(const key of ['framework','componentId','exampleId','entryUrl','sources','files'])assert.ok(Object.hasOwn(demo,key),key);}
 const registry=JSON.parse(await readFile(new URL('../public/demo-registry.json',import.meta.url)));
 assert.ok(registry.length&&registry.every(row=>/^[0-9a-f]{64}$/.test(row.artifactSha256)));
});
test('both selectors share allowlisted URL updates and retain fragments',async()=>{
 const source=await readFile(new URL('../src/components/NativeDemo.tsx',import.meta.url),'utf8');
 assert.match(source,/change\(selected\(\)\.framework,value\)/);
 assert.match(source,/IntersectionObserver/);
 const url=new URL('https://docs.test/krds/components/button.html?framework=solid#api');
 const next=resolveDemoSelection({records,query:'?framework=react&example=secondary'});
 url.searchParams.set('framework',next.framework);url.searchParams.set('example',next.exampleId);
 assert.equal(url.hash,'#api');assert.equal(resolveDemoSelection({records,query:url.search}).exampleId,'secondary');
});
import { parseArgs, coverage, planRows, verdict, frameworks, FORMS, OVERLAY, QWIK_QRL } from './native-previews/plan.mjs';
const acceptanceDoc=JSON.parse(await readFile(new URL('../demo-acceptance.json',import.meta.url)));
const families=acceptanceDoc.items.map(i=>i.componentId);
const kind=new Map(acceptanceDoc.items.map(i=>[i.componentId,i.classification]));
const playableRow=(framework,componentId,exampleId='default')=>({framework,componentId,exampleId,status:'playable',acceptanceId:`${componentId}-default`,classification:kind.get(componentId)});
const completeRegistry=[...frameworks.flatMap(f=>families.map(id=>playableRow(f,id))),playableRow('react','button','secondary')];
const definitionsOf=registry=>({schemaVersion:1,demos:registry.map(({framework,componentId,exampleId,status})=>({framework,componentId,exampleId,status}))});
test('runner flags filter development runs only',()=>{
 assert.deepEqual(parseArgs([]),{frameworks:[],slice:null,browser:'chromium',filtered:false,reuse:null});
 const o=parseArgs(['--framework','react','--slice=2/4','--browser','webkit']);assert.deepEqual([o.frameworks,o.slice,o.browser,o.filtered],[['react'],{kind:'shard',index:2,total:4},'webkit',true]);
 assert.deepEqual(parseArgs(['--slice','button,modal']).slice,{kind:'components',components:['button','modal']});
 for(const bad of [['--framework','preact'],['--browser','firefox'],['--slice','5/4'],['--bogus']])assert.throws(()=>parseArgs(bad));
});
test('unfiltered coverage requires a playable default for each of 54 families in all seven frameworks',()=>{
 const options=parseArgs([]);
 assert.deepEqual(coverage({registry:completeRegistry,definitions:definitionsOf(completeRegistry),acceptance:acceptanceDoc,options}).problems,[]);
 const missing=completeRegistry.filter(r=>!(r.framework==='vue'&&r.componentId==='tabs'));
 const problems=coverage({registry:missing,definitions:definitionsOf(completeRegistry),acceptance:acceptanceDoc,options}).problems;
 assert.ok(problems.some(p=>p.includes('missing promised pair vue/tabs/default')));assert.ok(problems.some(p=>p.includes('expected 378')));
 assert.ok(coverage({registry:completeRegistry.map(r=>r.framework==='solid'&&r.componentId==='badge'?{...r,status:'unavailable'}:r),definitions:definitionsOf(completeRegistry),acceptance:acceptanceDoc,options}).problems.some(p=>p.includes('non-playable registry row solid/badge/default')));
 const reactOnly=completeRegistry.filter(r=>r.framework==='react');
 assert.ok(coverage({registry:reactOnly,definitions:definitionsOf(reactOnly),acceptance:acceptanceDoc,options}).problems.some(p=>p.includes('missing playable default solid/')));
 assert.deepEqual(coverage({registry:reactOnly,definitions:definitionsOf(reactOnly),acceptance:acceptanceDoc,options:parseArgs(['--framework','react'])}).problems,[]);
 const wrongKind=completeRegistry.map(r=>r.framework==='react'&&r.componentId==='badge'?{...r,classification:'interactive'}:r);
 assert.ok(coverage({registry:wrongKind,definitions:definitionsOf(wrongKind),acceptance:acceptanceDoc,options}).problems.some(p=>p.includes('acceptance mismatch react/badge')));
});
test('Chromium plans every row; WebKit rotates all seven frameworks plus breadth',()=>{
 const chromiumRows=planRows({registry:completeRegistry,options:parseArgs([])});
 assert.equal(chromiumRows.filter(r=>r.entry.status==='playable'&&r.entry.exampleId==='default').length,378);
 assert.equal(chromiumRows.length,379);
 const webkitRows=planRows({registry:completeRegistry,options:parseArgs(['--browser','webkit'])});
 const rotation=webkitRows.filter(r=>r.reasons.includes('webkit-rotation'));
 assert.deepEqual([...new Set(rotation.map(r=>r.entry.componentId))].sort(),[...families].sort());
 assert.deepEqual(new Set(rotation.map(r=>r.entry.framework)),new Set(frameworks));
 for(const f of frameworks)for(const id of [...FORMS,...OVERLAY])assert.ok(webkitRows.some(r=>r.entry.framework===f&&r.entry.componentId===id),`${f}/${id} in WebKit`);
 for(const id of QWIK_QRL)assert.ok(webkitRows.some(r=>r.entry.framework==='qwik'&&r.entry.componentId===id));
 const shards=[1,2,3].map(i=>planRows({registry:completeRegistry,options:parseArgs(['--slice',`${i}/3`])}).length);assert.equal(shards.reduce((a,b)=>a+b),379);
});
test('verdict rejects empty suites, missing, failed, duplicate and unplanned results',()=>{
 assert.deepEqual(verdict([],[]),['empty suite: no planned rows']);
 const planned=planRows({registry:completeRegistry.filter(r=>r.framework==='react'),options:parseArgs(['--framework','react'])});
 const ok=planned.map(({entry})=>({framework:entry.framework,componentId:entry.componentId,exampleId:entry.exampleId,status:'passed'}));
 assert.deepEqual(verdict(planned,ok),[]);
 assert.ok(verdict(planned,ok.slice(1)).some(p=>p.startsWith('no result for planned row')));
 assert.ok(verdict(planned,[...ok,ok[0]]).some(p=>p.startsWith('duplicate result')));
 assert.ok(verdict(planned,ok.map((r,i)=>i?r:{...r,status:'failed',error:'x'})).some(p=>p.startsWith('failed ')));
 assert.ok(verdict(planned,[...ok,{framework:'vue',componentId:'tabs',exampleId:'default',status:'passed'}]).some(p=>p.startsWith('unplanned')));
});

import {validateRegistry} from '../../../tools/docs-previews/contract.mjs';
test('generate-routes validation (no options, docs cwd) accepts acceptance-derived absentReferences and rejects others',async()=>{
 const registry=JSON.parse(await readFile(new URL('../public/demo-registry.json',import.meta.url),'utf8'));
 const row=registry.find(r=>r.absentReferences);
 assert.ok(row,'registry carries an absentReferences row');
 assert.doesNotThrow(()=>validateRegistry(registry));
 assert.throws(()=>validateRegistry([{...row,absentReferences:['/krds/previews/qwik/local-assets/other.svg']}]),/absent reference/);
});

import {clampFrameHeight} from '../src/demo-frame.ts';
test('frame height fits inline content, keeps a floor for overlays, and is at most 1200',()=>{
 const inline={layout:'inline',minHeight:240},tall={layout:'inline',minHeight:720},overlay={layout:'overlay',minHeight:640},tallOverlay={layout:'overlay',minHeight:900};
 assert.equal(clampFrameHeight(inline,100),100,'no empty space under short content');assert.equal(clampFrameHeight(inline,500),500);
 assert.equal(clampFrameHeight(tall,300),300);assert.equal(clampFrameHeight(tall,tall.minHeight),720,'registry height is reserved before the first size message');assert.equal(clampFrameHeight(tall,800),800);
 assert.equal(clampFrameHeight(overlay,300),640);assert.equal(clampFrameHeight(tallOverlay,700),900);
 assert.equal(clampFrameHeight({layout:'overlay',minHeight:240},300),640,'overlay floor applies below a smaller registry minimum');
 assert.equal(clampFrameHeight(inline,5000),1200);assert.equal(clampFrameHeight(tall,Number.NaN),720);
});
test('NativeDemo applies the shared clamp to the server height, each load and every size message',async()=>{
 const source=await readFile(new URL('../src/components/NativeDemo.tsx',import.meta.url),'utf8');
 assert.equal((source.match(/clampFrameHeight\(/g)??[]).length,3);
 assert.match(source,/sameExample=example===sizedExample;setHeight\(value=>clampFrameHeight\(record,sameExample\?value:record\.minHeight\)\);sizedExample=example/,'a reset keeps the height on screen');
 assert.doesNotMatch(source,/overlay'\?640:240/);
});
import {joinedExcerpts} from '../src/demo-source-view.ts';
test('excerpts read and copy as one piece of code',()=>{
 const props={value:'const a=1;',lines:[[{t:'const a=1;'}]]},component={value:'use(a);',lines:[[{t:'use(a);'}]]};
 assert.deepEqual(joinedExcerpts([props,component]),{value:'const a=1;\n\nuse(a);',lines:[...props.lines,[],...component.lines]});
 assert.equal(joinedExcerpts([props,{value:'use(a);'}]).lines,undefined,'uncolored code is not shown in part');
});
import {demoFiles} from '../scripts/demo-files.mjs';
import {createHash} from 'node:crypto';
test('page source join inlines excerpts instead of a ranged full file, and full files only without ranges',async()=>{
 const hash=b=>createHash('sha256').update(b).digest('hex');
 const full=Buffer.from('import x;\nexport function Tabs(){}\n'),start=10,end=full.length;
 const files=new Map([['/krds/demo-sources/a.tsx.txt',full],[`/krds/demo-sources/a.tsx.excerpt-${start}-${end}.txt`,full.subarray(start,end)],['/krds/demo-sources/host.ts.txt',Buffer.from('host')]]);
 const read=async url=>files.get(url);
 const record={sources:[{path:'a.tsx',role:'example',language:'tsx',symbolOrBranch:'Tabs',sha256:hash(full),downloadUrl:'/krds/demo-sources/a.tsx.txt',ranges:[{start,end,startLine:2,endLine:2,sha256:hash(full.subarray(start,end))}],excerpts:[{startLine:2,endLine:2,sha256:hash(full.subarray(start,end)),downloadUrl:`/krds/demo-sources/a.tsx.excerpt-${start}-${end}.txt`}]},{path:'host.ts',role:'host',language:'typescript',symbolOrBranch:'host',sha256:hash('host'),downloadUrl:'/krds/demo-sources/host.ts.txt'}]};
 const [ranged,plain]=await demoFiles(record,read);
 assert.equal('value' in ranged,false,'a ranged monolith is not inlined');
 assert.equal(ranged.excerpts[0].value,'export function Tabs(){}\n');
 assert.equal(plain.value,'host');
 files.set(`/krds/demo-sources/a.tsx.excerpt-${start}-${end}.txt`,Buffer.from('tampered'));
 await assert.rejects(demoFiles(record,read),/Stale preview source/);
});
import {tokensSpellingExactly as tokensFor,tokensUrl} from '../src/demo-source-view.ts';
test('the shown source carries highlight tokens, and a ranged one publishes full-file tokens that spell the file',async()=>{
 const hash=b=>createHash('sha256').update(b).digest('hex');
 const full=Buffer.from('const label = "탭";\nexport function Tabs(){ return <b>{label}</b>; }\n'),start=full.indexOf('export'),end=full.length;
 const url='/krds/demo-sources/a.tsx.txt',excerptUrl=`/krds/demo-sources/a.tsx.excerpt-${start}-${end}.txt`;
 const files=new Map([[url,full],[excerptUrl,full.subarray(start,end)],['/krds/demo-sources/host.ts.txt',Buffer.from('const host = 1;')]]);
 const record={sources:[{path:'host.ts',role:'host',language:'ts',symbolOrBranch:'host',sha256:hash(files.get('/krds/demo-sources/host.ts.txt')),downloadUrl:'/krds/demo-sources/host.ts.txt'},{path:'a.tsx',role:'example',language:'tsx',symbolOrBranch:'Tabs',sha256:hash(full),downloadUrl:url,excerpts:[{startLine:2,endLine:2,sha256:hash(full.subarray(start,end)),downloadUrl:excerptUrl}]}]};
 const published=new Map();
 const [host,example]=await demoFiles(record,async u=>files.get(u),(u,text)=>{published.set(u,text);});
 assert.equal('lines' in host,false,'a file the view never renders carries no tokens');
 const excerpt=example.excerpts[0];
 assert.equal(excerpt.lines.map(line=>line.map(token=>token.t).join('')).join('\n'),excerpt.value);
 assert.ok(excerpt.lines.flat().some(token=>token.c),'the excerpt is colored');
 assert.equal(example.tokensUrl,'/krds/demo-sources/a.tsx.tokens.json');assert.equal(tokensUrl(example),example.tokensUrl);
 const lines=JSON.parse(published.get(example.tokensUrl));
 assert.deepEqual(tokensFor(full.toString(),lines),lines);
 assert.equal(tokensFor(full.toString()+'changed',lines),undefined,'tokens for other text are not used');
 assert.equal(tokensFor('a',[[{t:'a',c:'red'}]]),undefined,'only site color variables are accepted');
 assert.equal(tokensFor('a',{}),undefined);
});
import {pngStats,isBlank} from './native-previews/png.mjs';
import {deflateSync,crc32} from 'node:zlib';
test('shell capture gate decodes PNGs and rejects a flat unpainted frame (review M10)',()=>{
 const chunk=(kind,body)=>{const head=Buffer.alloc(8);head.writeUInt32BE(body.length);head.write(kind,4,'latin1');const crc=Buffer.alloc(4);crc.writeUInt32BE(crc32(Buffer.concat([Buffer.from(kind,'latin1'),body])));return Buffer.concat([head,body,crc]);};
 const png=(w,h,pixel,filter=0)=>{const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;const rows=[];for(let y=0;y<h;y++){const row=Buffer.alloc(1+w*4);row[0]=filter;for(let x=0;x<w;x++){const [r,g,b]=pixel(x,y);row.set([r,g,b,255],1+x*4);}rows.push(row);}return Buffer.concat([Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))]);};
 const blank=pngStats(png(32,32,()=>[255,255,255]));assert.deepEqual([blank.colors,blank.varied],[1,0]);assert.ok(isBlank(blank));
 const painted=pngStats(png(32,32,(x,y)=>[x*8,y*8,(x+y)*4]));assert.ok(painted.colors>=16&&!isBlank(painted));
});
test('shell 320 px + 200% capture is a painted, preview-in-view gate',async()=>{
 const shell=await readFile(new URL('./native-previews/shell.mjs',import.meta.url),'utf8');
 assert.match(shell,/paintedScreenshot\(page, resolve\(dir, `\$\{component\}-320-text-200\.png`\)\)/);
 assert.doesNotMatch(shell,/page\.screenshot\(/,'every shell page capture is gated non-blank');
});
test('runner order and hooks: full-file toggle after baselines, registry floor in shell, acceptance in visual (run 7)',async()=>{
 const row=await readFile(new URL('./native-previews/row.mjs',import.meta.url),'utf8'),shell=await readFile(new URL('./native-previews/shell.mjs',import.meta.url),'utf8'),visual=await readFile(new URL('./native-previews/visual.mjs',import.meta.url),'utf8'),scenarios=await readFile(new URL('./native-previews/scenarios.mjs',import.meta.url),'utf8');
 assert.ok(row.indexOf("'전체 파일 보기'")>row.indexOf("'reset returns to initial baseline'"),'shell control activation must follow the initial/reset baselines');
 assert.ok(row.indexOf('openFullFileAfterFrameChecks(')>row.indexOf("'reset returns to initial baseline'"),'the full-file step runs after the frame baselines');
 assert.doesNotMatch(shell,/=== '240px'/);assert.match(shell,/frameFloor\(/);
 assert.match(visual,/acceptance: acceptance\?\.get\(entry\.acceptanceId\)/);
 assert.doesNotMatch(scenarios,/endsWith\(state\.src\)/,'no fixed loaded-image path');
});
import { fingerprint, openLedger, reusable, remember, closeLedger } from './native-previews/reuse.mjs';
import { serve, TRACE_HEADER } from './native-previews/server.mjs';
import { mkdtemp, mkdir, writeFile as writeFileReuse, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join as joinReuse } from 'node:path';
test('reuse flag keeps the run unfiltered and needs a ledger path',()=>{
 const o=parseArgs(['--reuse','ledger.json','--browser','webkit']);assert.deepEqual([o.reuse,o.filtered,o.browser],['ledger.json',false,'webkit']);
 assert.throws(()=>parseArgs(['--reuse']));assert.throws(()=>parseArgs(['--reuse','--browser']));
});
test('fingerprints are canonical: key order does not matter, values do',()=>{
 assert.equal(fingerprint({a:1,b:[2,{c:3,d:4}]}),fingerprint({b:[2,{d:4,c:3}],a:1}));
 assert.notEqual(fingerprint({a:1}),fingerprint({a:2}));assert.match(fingerprint(null),/^[0-9a-f]{64}$/);
});
test('a ledger from another environment, browser or schema is not trusted',()=>{
 const stored=JSON.stringify({schemaVersion:1,browser:'chromium',environment:'e1',units:{'row:react/button/default':{inputs:'i',trace:{'a.html':'h'},result:{status:'passed'},provenance:{sourceSha:'s'}}}});
 assert.equal(Object.keys(openLedger(stored,{browser:'chromium',environment:'e1'}).prior).length,1);
 for(const [text,identity] of [[stored,{browser:'webkit',environment:'e1'}],[stored,{browser:'chromium',environment:'e2'}],[stored.replace('"schemaVersion":1','"schemaVersion":0'),{browser:'chromium',environment:'e1'}],['not json',{browser:'chromium',environment:'e1'}],[undefined,{browser:'chromium',environment:'e1'}]])assert.deepEqual(openLedger(text,identity).prior,{});
});
test('a unit is reused only when its inputs and every traced file, present or absent, are unchanged',()=>{
 const record={inputs:'i',trace:{'components/button.html':'h1','previews/react/missing.png':null},result:{status:'passed'},provenance:{sourceSha:'s'}};
 const files={'components/button.html':'h1'},hashOf=path=>files[path]??null;
 assert.deepEqual(reusable(record,{inputs:'i',hashOf}),{ok:true});
 assert.match(reusable(record,{inputs:'other',hashOf}).reason,/inputs/);
 assert.match(reusable(record,{inputs:'i',hashOf:path=>path==='components/button.html'?'h2':null}).reason,/components\/button\.html changed/);
 assert.match(reusable(record,{inputs:'i',hashOf:path=>path.endsWith('.png')?'now-present':'h1'}).reason,/missing\.png changed/);
 assert.match(reusable(undefined,{inputs:'i',hashOf}).reason,/no earlier result/);
 assert.match(reusable({...record,trace:{}},{inputs:'i',hashOf}).reason,/empty trace/);
 assert.match(reusable({...record,result:{status:'failed'}},{inputs:'i',hashOf}).reason,/not a pass/);
});
test('the next ledger keeps reused records, adds traced passes and drops failures, untraced runs and unplanned units',()=>{
 const ledger=openLedger(JSON.stringify({schemaVersion:1,browser:'chromium',environment:'e',units:{kept:{inputs:'i',trace:{a:'1'},result:{status:'passed'},provenance:{sourceSha:'old'}},stale:{inputs:'i',trace:{a:'1'},result:{status:'passed'},provenance:{sourceSha:'old'}}}}),{browser:'chromium',environment:'e'});
 remember(ledger,'kept',{reused:true});
 remember(ledger,'fresh',{inputs:'j',result:{status:'passed',n:1}});
 remember(ledger,'failed',{inputs:'j',result:{status:'failed'}});
 remember(ledger,'untraced',{inputs:'j',result:{status:'passed'}});
 const traces={fresh:{b:'2'},failed:{b:'2'},untraced:{}};
 const next=JSON.parse(closeLedger(ledger,{traceOf:unit=>traces[unit]??{},unattributed:{shared:'9'},provenance:{sourceSha:'new'}}));
 assert.deepEqual(Object.keys(next.units).sort(),['fresh','kept']);
 assert.deepEqual(next.units.kept.provenance,{sourceSha:'old'});
 assert.deepEqual(next.units.fresh,{inputs:'j',trace:{b:'2',shared:'9'},result:{status:'passed',n:1},provenance:{sourceSha:'new'}});
 assert.deepEqual([next.schemaVersion,next.browser,next.environment],[1,'chromium','e']);
});
test('the preview server attributes every request, served or missing, to the unit named in its header',async()=>{
 const dist=await mkdtemp(joinReuse(tmpdir(),'krds-preview-trace-'));
 try{
  await mkdir(joinReuse(dist,'components'));await writeFileReuse(joinReuse(dist,'components/button.html'),'button');await writeFileReuse(joinReuse(dist,'index.html'),'home');
  const server=await serve(dist);
  try{
   const get=(path,unit)=>fetch(server.origin+path,unit?{headers:{[TRACE_HEADER]:unit}}:{}).then(r=>r.status);
   assert.deepEqual([await get('/krds/components/button.html?framework=react','row:a'),await get('/krds/components/none.html','row:a'),await get('/krds/','row:b'),await get('/krds/index.html'),await get('/elsewhere','row:b')],[200,404,200,200,404]);
   assert.deepEqual(server.traceOf('row:a'),{'components/button.html':createHashReuse('button'),'components/none.html':null});
   assert.deepEqual(server.traceOf('row:b'),{'index.html':createHashReuse('home')});
   assert.deepEqual(server.unattributed(),{'index.html':createHashReuse('home')});
   assert.deepEqual(server.traceOf('row:never'),{});
   assert.equal(server.hashOf('components/button.html'),createHashReuse('button'));assert.equal(server.hashOf('components/none.html'),null);assert.equal(server.hashOf('components'),null);
  }finally{await server.close();}
 }finally{await rm(dist,{recursive:true,force:true});}
});
import { createHash as createHashNode } from 'node:crypto';
function createHashReuse(text){return createHashNode('sha256').update(text).digest('hex');}
import { moduleIdentity } from './native-previews/row.mjs';
test('a compiled module belongs to the longest component family its path names, so back-button is not Button',()=>{
 const entry=component=>({framework:'react',package:'@unofficial-krds/react',packageVersion:'1.0.0',componentId:component});
 const manifest=ids=>({framework:'react',identity:{package:'@unofficial-krds/react',version:'1.0.0',renderer:'react-dom',compiler:'vite'},modules:ids.map(id=>({id}))});
 const modules=['packages/react/dist/components/back-button/index.js','packages/react/dist/components/button/index.js','packages/react/dist/index.js'];
 const families=['button','back-button'];
 assert.deepEqual(moduleIdentity(entry('button'),manifest(modules),families).componentModules,['packages/react/dist/components/button/index.js']);
 assert.deepEqual(moduleIdentity(entry('back-button'),manifest(modules),families).componentModules,['packages/react/dist/components/back-button/index.js']);
 assert.deepEqual(moduleIdentity(entry('button'),manifest(['packages/react/dist/components/back-button/index.js','packages/react/dist/index.js']),families).componentModules,['packages/react/dist/index.js (bundle)']);
});
test('React ships the page parts only inside PageFrame, so their previews name that module',()=>{
 const manifest=framework=>({framework,identity:{package:`@unofficial-krds/${framework}`,version:'1.0.0',renderer:framework,compiler:'vite'},modules:[{id:`packages/${framework}/dist/page-frame.js`}]});
 const entry=framework=>({framework,package:`@unofficial-krds/${framework}`,packageVersion:'1.0.0',componentId:'header'});
 assert.deepEqual(moduleIdentity(entry('react'),manifest('react'),['header','button']).componentModules,['packages/react/dist/page-frame.js']);
 assert.throws(()=>moduleIdentity(entry('solid'),manifest('solid'),['header','button']),/no @unofficial-krds\/solid module for header/);
});

import {execFileSync} from 'node:child_process';
import {loadPropExamples,propExampleId,propSnippet} from '../../../tools/docs-previews/prop-examples.mjs';
const repository=new URL('../../../',import.meta.url).pathname;
test('prop examples in the seven fixtures are the ones the guides describe',()=>{
 execFileSync(process.execPath,['tools/docs-previews/write-prop-examples.mjs','--check'],{cwd:repository});
});
test('a prop snippet copies a whole file and points at the lines of the explained props',()=>{
 const longPath=loadPropExamples(repository).find(example=>example.componentId==='breadcrumb'&&example.id==='long-path');
 for(const [framework,line] of Object.entries({react:'maxVisible={3}',vue:':max-visible="3"',angular:'[maxVisible]="3"',lit:'.maxVisible=${3}'})){
  const {code,usage,importCode}=propSnippet(framework,longPath);
  assert.deepEqual(usage.explained.map(index=>usage.lines[index].trim()),[line]);
  assert.ok(code.includes(importCode.split('\n')[0])&&usage.lines.every(shown=>code.includes(shown)));
 }
});
test('a prop snippet writes the label, tab contents and connected text the way each framework takes them',()=>{
 const find=(componentId,id)=>loadPropExamples(repository).find(example=>example.componentId===componentId&&example.id===id);
 const code=(framework,...example)=>propSnippet(framework,find(...example)).code;
 assert.ok(code('react','button','variant').includes('<Button variant="primary">신청하기</Button>'));
 assert.ok(code('angular','button','variant').includes('<button krdsButton variant="primary">신청하기</button>'));
 assert.ok(code('lit','button','variant').includes("<krds-button .variant=${'primary'}>신청하기</krds-button>"));
 assert.ok(code('vue','tabs','items').includes('<template #guide>신청 자격과 기간을 확인하세요.</template>'));
 assert.ok(code('angular','tabs','items').includes("panel: '신청 자격과 기간을 확인하세요.'"));
 for(const framework of ['react','solid','qwik'])assert.match(code(framework,'text-input','error'),/<>[\s\S]*<p id="phone-error">[\s\S]*<\/>/,framework);
});
test('prop examples belong to the props section, so the demo rows leave them out',()=>{
 const row=playableRow('react','breadcrumb',propExampleId({id:'long-path'}));
 assert.equal(planRows({registry:[...completeRegistry,row],options:parseArgs([])}).length,379);
});
