import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const site = resolve(import.meta.dirname, '..');
const modulePath = resolve(site, 'scripts/content.mjs');
const api = async () => { try { return await import(modulePath); } catch (error) { if(error.code==='ERR_MODULE_NOT_FOUND') assert.fail('typed Markdown content parser must exist'); throw error; } };

test('rich tables, raw anchors and nested mixed lists retain inline and block structure', async () => {
 const {parseDocument}=await api();
 const page=parseDocument('# Rich\n\n| API | Value |\n| --- | --- |\n| `a\\|b` | [**guide**](../guide?x=1#part)<br>next |\n\n3. **parent**\n   - [child](./child)\n     1. `third`\n\n<a href="../_legal/index.html" target="_self">rights</a>\n', 'components/rich.md');
 const table=page.blocks.find(x=>x.type==='table');
 assert.equal(table.rows[0][0][0].value,'a|b');
 assert.equal(table.rows[0][1][0].href,'/krds/guide.html?x=1#part');
 assert.equal(table.rows[0][1][0].children[0].type,'strong');
 assert.equal(table.rows[0][1][1].type,'break');
 const list=page.blocks.find(x=>x.type==='list');
 assert.equal(list.ordered,true); assert.equal(list.start,3);
 assert.equal(list.items[0].blocks[1].ordered,false);
 assert.equal(list.items[0].blocks[1].items[0].blocks[1].ordered,true);
 assert.equal(page.blocks.at(-1).children[0].href,'/krds/_legal/index.html');
});
test('base helper preserves relative, already based, query, fragment and external destinations', async()=>{
 const {docUrl}=await api();
 for(const [input,expected] of [['../legal/','/krds/legal/'],['/krds/sources/a.txt?x=1#part','/krds/sources/a.txt?x=1#part'],['./button.md#api','/krds/components/button.html#api'],['#api','#api'],['?x=1','/krds/components/rich.html?x=1'],['https://example.test/a','https://example.test/a'],['mailto:dev@example.test','mailto:dev@example.test']]) assert.equal(docUrl(input,'components/rich.md'),expected);
 assert.throws(()=>docUrl('javascript:alert(1)','a.md'),/Unsupported URL/);
});
test('fenced native source remains inert and duplicate Korean/code headings match old slugs',async()=>{
 const {parseDocument,slugify}=await api();
 const source='## 한글 `Code`\n\n## 한글 `Code`\n\n```tsx\n<Button onClick={() => alert(1)}>x</Button>\n```\n\n```svelte\n<script>let n = 1;</script>\n```\n';
 const page=parseDocument(source,'example.md');
 assert.deepEqual(page.headings.map(x=>x.id),[slugify('한글 Code'),slugify('한글 Code')+'-1']);
 assert.equal(page.blocks[2].value,'<Button onClick={() => alert(1)}>x</Button>');
 assert.equal(page.blocks[3].language,'svelte');
 assert.equal(parseDocument('`&amp;` and &amp;', 'entities.md').blocks[0].children[0].value,'&amp;');
 assert.deepEqual(parseDocument('## Repeat\n\n## Repeat-1\n\n## Repeat','duplicate.md').headings.map(h=>h.id),['repeat','repeat-1','repeat-2']);
 assert.throws(()=>parseDocument('# x\n\n<script>alert(1)</script>','bad.md'),/bad.md:3.*Unsupported/);
 assert.throws(()=>parseDocument('<a href="/a" onclick="bad()">x<\/a>','bad.md'),/Unsupported/);
});
test('all real documents parse once with baseline heading parity and deterministic search records',async()=>{
 const {buildPages,buildSearchRecords}=await api(); const pages=await buildPages(site);
 const baseline=JSON.parse(await readFile(resolve(site,'tests/fixtures/vitepress-baseline.json'),'utf8'));
 assert.equal(pages.length,70);
 for(const before of baseline.pages.filter(x=>x.path!=='_legal/index.html')){
  const page=pages.find(x=>x.outputPath===before.path);assert.ok(page,before.path);
  assert.deepEqual(page.headings.map(x=>x.id),before.headingIds,before.path);
 }
 assert.ok(pages.find(x=>x.sourcePath==='components/button.md').blocks.some(x=>x.type==='table'));
 assert.ok(pages.find(x=>x.sourcePath==='getting-started/styling.md').blocks.some(x=>x.type==='code'));
 const records=buildSearchRecords(pages);assert.deepEqual(records,buildSearchRecords(await buildPages(site)));
 assert.ok(records.some(x=>x.title==='Badge'&&x.text.includes('배지')));
});

test('zero is a valid ordered-list start and unordered lists retain their default',async()=>{
 const {parseDocument}=await api();
 const ordered=parseDocument('0. zero\n1. one\n','zero.md').blocks[0];
 assert.equal(ordered.ordered,true);assert.equal(ordered.start,0);
 const unordered=parseDocument('- item\n','unordered.md').blocks[0];
 assert.equal(unordered.ordered,false);assert.equal(unordered.start,1);
});
test('component names in prose link once to their page and keep existing links',async()=>{
 const {linkComponentNames}=await import('../scripts/component-links.mjs');
 const code=value=>({type:'code',value}),hrefs=new Map([['Modal','/krds/components/modal.html'],['NativeSelect','/krds/components/native-select.html']]);
 const linked={type:'link',href:'/krds/components/native-select.html',children:[{type:'text',value:'Select'}]};
 const [prose,named,example]=linkComponentNames([{type:'paragraph',children:[code('Modal'),code('Modal'),code('open')]},{type:'list',items:[{id:'a',blocks:[{type:'paragraph',children:[linked,code('NativeSelect')]}]}]},{type:'code',value:'Modal',language:'ts'}],hrefs);
 assert.deepEqual(prose.children,[{type:'link',href:'/krds/components/modal.html',children:[code('Modal')]},code('Modal'),code('open')]);
 assert.deepEqual(named.items[0].blocks[0].children,[linked,code('NativeSelect')]);assert.equal(example.value,'Modal');
});
test('navigation exposes deliberate landing pages, unique real page IDs and the pattern sources under the legal section',async()=>{
 const {buildPages,buildNavigation}=await api();const pages=await buildPages(site),navigation=buildNavigation(pages);
 const quick=navigation.find(item=>item.id==='getting-started'),compatibility=navigation.find(item=>item.id==='compatibility/index.md'),legal=navigation.find(item=>item.id==='legal');
 assert.equal(quick.href,'/krds/getting-started/installation.html');assert.equal(quick.children[0].id,'getting-started/installation.md');
 assert.equal(compatibility.href,'/krds/compatibility/index.html');assert.equal(compatibility.children,undefined);assert.equal(navigation.find(item=>item.id==='examples'),undefined);
 assert.equal(legal.href,'/krds/legal/index.html');assert.deepEqual(legal.children.map(item=>item.id),['legal/index.md','patterns/sources.md']);
 const links=navigation.flatMap(item=>item.children??[item]);assert.equal(new Set(links.map(item=>item.id)).size,links.length);
 for(const page of pages.filter(page=>page.sourcePath&&page.sourcePath!=='index.md')) assert.equal(links.filter(item=>item.id===page.currentId).length,1,page.currentId);
 assert.deepEqual(pages.find(page=>page.sourcePath==='getting-started/forms.md').breadcrumbs,[{id:'home',label:'홈',href:'/krds/'},{id:'getting-started',label:'빠른 시작',href:'/krds/getting-started/installation.html'}]);
 for(const leaf of [compatibility]){const page=pages.find(page=>page.currentId===leaf.id);assert.deepEqual(page.breadcrumbs,[{id:'home',label:'홈',href:'/krds/'}]);assert.equal(page.previous,undefined);assert.equal(page.next,undefined);}
});
test('browser-recognized encoded dots and backslashes stay beneath the base',async()=>{
 const {docUrl}=await api();const suffix='?next=%2Fdeep%3Fx#frag%2Fpart';
 const cases=[
  ['/%2e%2e/outside','/krds/outside.html'],
  ['../%2e%2e/outside','/krds/outside.html'],
  ['/%2e/%2E%2e/outside','/krds/outside.html'],
  ['/krds/.%2E/outside','/krds/outside.html'],
  ['..\\%2E.\\outside.md','/krds/outside.html'],
  ['/krds\\components\\button.md','/krds/components/button.html'],
  ['/sources/a%2Fb%3F.txt','/krds/sources/a%2Fb%3F.txt'],
 ];
 for(const [input,expected]of cases){const result=docUrl(input+suffix,'components/probe.md');assert.equal(result,expected+suffix,input);assert.ok(new URL(result,'https://moreal.github.io').pathname.startsWith('/krds/'),input);}
 assert.equal(docUrl('https://example.test/%2e%2e/outside'+suffix),'https://example.test/%2e%2e/outside'+suffix);
});

test('explicit heading anchors keep stable IDs independent of localized wording',async()=>{
 const {parseDocument}=await api();
 const page=parseDocument('# 배지 {#badge}\n\n## 네이티브 지원 현황 {#native-availability}\n\n## 네이티브 지원 현황\n\n## `코드` 포함 {#with-code}\n','anchors.md');
 assert.deepEqual(page.headings.map(h=>[h.id,h.title]),[['badge','배지'],['native-availability','네이티브 지원 현황'],[`${'네이티브 지원 현황'.normalize('NFKD').toLowerCase().replaceAll(' ','-')}`,'네이티브 지원 현황'],['with-code','코드 포함']]);
 assert.equal(page.title,'배지');
 assert.deepEqual(page.blocks[3].children.map(c=>c.type),['code','text']);
 assert.throws(()=>parseDocument('## A {#dup}\n\n## B {#dup}','dup.md'),/dup.md:3.*duplicate heading anchor/);
});
test('framework parts keep one body per framework and reject an incomplete set',async()=>{
 const {parseDocument}=await api();
 const names={react:'React',vue:'Vue',svelte:'Svelte',angular:'Angular',lit:'Lit',qwik:'Qwik',solid:'SolidJS'};
 const written=Object.entries(names).map(([id,label])=>`**${label}**. ${label} 설명\n\n\`\`\`ts\n\timport '${id}';\n\`\`\`\n`).join('\n');
 const page=parseDocument(`# 제목\n\n<!-- framework-select -->\n\n<!-- frameworks react -->\n\n\`\`\`sh\nbuild krds-react\n\`\`\`\n\n<!-- /frameworks -->\n\n<!-- frameworks -->\n\n${written}\n<!-- /frameworks -->\n`,'getting-started/example.md');
 const [,select,commands,parts]=page.blocks;
 assert.deepEqual(select.frameworks.map(({id})=>id).sort(),Object.keys(names).sort());
 for(const [id,label] of Object.entries(names)){
  assert.equal(commands.blocks[id][0].value,`build krds-${id}`);
  assert.deepEqual(parts.blocks[id].map(block=>block.type),['paragraph','code']);
  assert.equal(parts.blocks[id][0].children[0].value,`${label} 설명`);
  assert.equal(parts.blocks[id][1].value,`  import '${id}';`);
 }
 assert.throws(()=>parseDocument(`# 제목\n\n<!-- frameworks -->\n\n**Vue**\n\n내용\n\n<!-- /frameworks -->\n`,'getting-started/example.md'),/framework part without/);
 assert.throws(()=>parseDocument('# 제목\n\n<!-- frameworks react -->\n\n내용\n','getting-started/example.md'),/framework marker/);
});
