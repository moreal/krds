import { renderToString } from '@solidjs/web';
import { marked } from 'marked';
import { frameworks } from '../../../tools/docs-previews/contract.mjs';
import { frameworkLabels } from '../../../tools/docs-previews/assemble.mjs';
import { comparisonValues, namedElements, propSnippet } from '../../../tools/docs-previews/prop-examples.mjs';
import { decodeEntities } from '../src/urls.ts';
import { highlight } from './highlight.mjs';

const inline = text => marked.Lexer.lexInline(text).map(token => {
 if(token.type==='codespan')return {type:'code',value:token.text};
 if(token.type==='text')return {type:'text',value:decodeEntities(token.text)};
 throw new Error(`Prop example prose supports text and code only: ${text}`);
});

const withoutIndent = (line, width) => {
 let rest=width;
 return line.flatMap(token=>{const cut=Math.min(rest,token.t.length);rest-=cut;return cut===token.t.length?[]:[{...token,t:token.t.slice(cut)}];});
};

function usageCode({ code, language, usage }) {
 const lines=highlight(code,language).slice(usage.start,usage.start+usage.lines.length).map(line=>withoutIndent(line,usage.indent));
 if(lines.map(line=>line.map(token=>token.t).join('')).join('\n')!==usage.lines.join('\n'))throw new Error('Highlighted usage differs from its snippet');
 return {copied:code,language,lines,explained:usage.explained};
}

const importCode = ({ importCode: copied }) => ({copied,language:'ts',lines:highlight(copied,'ts'),explained:[]});

const hydrationMarks = / _hk=[^\s>]+|<!--[^>]*-->/g;
const exampleAddresses = / href=(?:"[^"]*"|[^\s>]+)/g;
const exampleReferences = / (?:id|for|name|aria-labelledby|aria-describedby|aria-controls)=(?:"[^"]*"|[^\s>]+)/g;
async function renderResult(example, values) {
 const { componentId, exportName }=example;
 const Component=(await import(`@unofficial-krds/solid/${componentId}`))[exportName];
 const component=renderToString(()=>Component(values)).replace(hydrationMarks,'').replace(exampleAddresses,'').replace(exampleReferences,'');
 const html=component+namedElements(example,values).map(({text})=>`<p>${text}</p>`).join('');
 return {html,spoken:decodeEntities(html.replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim()};
}

function declaredProps(table) {
 return new Map(table.rows.map(([name,type,defaultValue])=>[name[0].value,{type:type[0].value,required:name.length>1,defaultValue:defaultValue[0].type==='code'?defaultValue:[]}]));
}

export async function replacePropsProseWithExamples(blocks, examples) {
 const start=blocks.findIndex(block=>block.type==='heading'&&block.id==='props'), end=blocks.findIndex(block=>block.type==='heading'&&block.id==='all-props');
 if(start<0||end<start)throw new Error(`${examples[0].componentId}: the props section has no examples`);
 const declared=declaredProps(blocks[end+1]);
 const perFramework=build=>Object.fromEntries(frameworks.map(framework=>[framework,build(framework)]));
 const [heading,...prose]=blocks.slice(start,end);
 const block={
  type:'prop-examples',id:heading.id,title:heading.children[0].value,
  frameworks:frameworks.map(id=>({id,label:frameworkLabels[id]})).sort((a,b)=>a.label.localeCompare(b.label,'en')),
  imports:perFramework(framework=>importCode(propSnippet(framework,examples[0]))),
  examples:await Promise.all(examples.map(async(example,index)=>({
   id:prose[index*2].id,title:example.title,description:prose[index*2+1].children,
   props:example.props.map(({name,note})=>({name,...declared.get(name),note:inline(note)})),
   ...(example.opener?{modal:{opener:example.opener,action:example.action,values:example.values}}:{}),
   results:example.opener?[]:await Promise.all([{label:'이 코드의 결과',values:example.values},...(example.comparisons??[]).map(comparison=>({label:comparison.label,values:comparisonValues(example,comparison)}))]
    .map(async({label,values})=>({label:inline(label),...await renderResult(example,values)}))),
   code:perFramework(framework=>usageCode(propSnippet(framework,example))),
  }))),
 };
 return [...blocks.slice(0,start),block,...blocks.slice(end)];
}
