import {createHash} from 'node:crypto';
import {appendFile,mkdir,readFile,readdir,rename,rm,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {promisify} from 'node:util';
import {brotliCompress,brotliDecompress,constants} from 'node:zlib';
import {analyzeApp,executedParts,findExecutedChange} from './executed-code.mjs';

export const recordedFrameworks=new Set(['react','solid','svelte','vue']);
const schemaVersion=1;
const compression={params:{[constants.BROTLI_PARAM_QUALITY]:5,[constants.BROTLI_PARAM_LGWIN]:constants.BROTLI_MAX_WINDOW_BITS}};
const reusableOutcomes=new Set(['passed','manual-required']);
const appScript=/^\/assets\/[^/]+\.js$/;
const contentHash=/-[\w-]{8}\.(js|css)\b/g;
const sha256=content=>createHash('sha256').update(content).digest('hex');

async function digest(root,paths) {
  const lines=[];
  async function add(path) {
    const entries=await readdir(join(root,path),{withFileTypes:true}).catch(error=>{if(error.code==='ENOTDIR')return null;throw error;});
    if(!entries)lines.push(`${path} ${sha256(await readFile(join(root,path)))}`);
    else for(const entry of entries)await add(`${path}/${entry.name}`);
  }
  for(const path of paths)await add(path);
  return sha256(lines.sort().join('\n'));
}

async function digestServedFiles(snapshot) {
  const lines=[];
  for(const {path,sha256:hash} of snapshot.files) {
    if(appScript.test(path))continue;
    const content=path.endsWith('.html')?sha256((await readFile(join(snapshot.directory,path),'utf8')).replace(contentHash,'.$1')):hash;
    lines.push(`${path.replace(contentHash,'.$1')} ${content}`);
  }
  return sha256(lines.sort().join('\n'));
}

export async function describeRun(root,snapshot) {
  const scripts=snapshot.files.filter(file=>appScript.test(file.path));
  if(scripts.length!==1)throw new Error(`Expected one app script in ${snapshot.directory}, found ${scripts.length}`);
  return {
    script:{path:scripts[0].path,source:await readFile(join(snapshot.directory,scripts[0].path),'utf8')},
    conditions:{
      'test tools':await digest(root,['tools/testing','tools/run-contract-tests.mjs','tests/compatibility/browser-environment.mjs','tests/compatibility/headed-browser.mjs','packages/test-contracts/dist','playwright.config.ts']),
      'scenario list':await digest(root,['catalog/full-catalog-scenarios.json','catalog/fixture-cases.json']),
      'installed packages, browser or Node':sha256(`${process.version} ${await digest(root,['yarn.lock'])}`),
      'styles, page or local assets':await digestServedFiles(snapshot),
    },
  };
}

export async function readRecordings(directory) {
  const recordings=new Map();
  for(const name of await readdir(directory))recordings.set(name.replace('__','/').replace(/\.json$/,''),JSON.parse(await readFile(join(directory,name),'utf8')));
  return recordings;
}

export function toHistory({script,conditions},outcomes,recordings) {
  const scenarios={};
  for(const [id,outcome] of outcomes) {
    const recording=recordings.get(id);
    if(!reusableOutcomes.has(outcome)||!recording?.complete)continue;
    scenarios[id]={outcome,ranges:recording.scripts.filter(item=>item.path===script.path).map(item=>item.ranges)};
  }
  return {schemaVersion,script,conditions,scenarios};
}

export function selectScenarios(history,run,ids) {
  const everything=reason=>new Map(ids.map(id=>[id,reason]));
  if(!history)return everything('No earlier run to compare with');
  const changed=Object.keys(run.conditions).filter(name=>run.conditions[name]!==history.conditions[name]);
  if(changed.length)return everything(`Changed: ${changed.join('; ')}`);
  if(history.script.source===run.script.source)return new Map(ids.filter(id=>!history.scenarios[id]).map(id=>[id,'No earlier passing record']));
  const before=analyzeApp(history.script.source),after=analyzeApp(run.script.source);
  const selected=new Map();
  for(const id of ids) {
    const scenario=history.scenarios[id];
    const reason=scenario?.ranges.length?findExecutedChange(before,after,executedParts(scenario.ranges)):'No earlier passing record';
    if(reason)selected.set(id,reason);
  }
  return selected;
}

export function findMissed(history,selected,outcomes) {
  return [...outcomes].filter(([id,outcome])=>!selected.has(id)&&outcome!==history.scenarios[id].outcome).map(([id,outcome])=>({id,before:history.scenarios[id].outcome,now:outcome}));
}

export async function loadHistory(directory) {
  const content=await readFile(join(directory,'history.json.br')).catch(error=>{if(error.code==='ENOENT')return null;throw error;});
  if(!content)return null;
  const history=JSON.parse(await promisify(brotliDecompress)(content));
  return history.schemaVersion===schemaVersion?history:null;
}

export async function saveHistory(directory,history) {
  await mkdir(directory,{recursive:true});
  const file=join(directory,'history.json.br');
  await writeFile(`${file}.partial`,await promisify(brotliCompress)(JSON.stringify(history),compression));
  await rename(`${file}.partial`,file);
}

export function summarize(framework,{total,selected,missed}) {
  const reasons=Map.groupBy(selected.values(),reason=>reason);
  const lines=[`${framework}: ${selected.size} of ${total} catalog scenarios need to run again after this change. All ${total} were run.`];
  if(reasons.size===1)lines.push(`Reason: ${[...reasons.keys()][0]}`);
  else if(selected.size)lines.push(`Selected: ${[...selected.keys()].join(', ')}`);
  if(missed.length)lines.push(`WARNING: ${missed.length} scenario(s) changed outcome without being selected: ${missed.map(item=>`${item.id} (${item.before} → ${item.now})`).join(', ')}`);
  return lines;
}

export async function compareWithHistory({framework,root,snapshot,outcomes,recordingDirectory,historyDirectory,reportPath,stepSummary}) {
  const run=await describeRun(root,snapshot);
  const history=await loadHistory(historyDirectory);
  const recordings=await readRecordings(recordingDirectory);
  const selected=selectScenarios(history,run,[...outcomes.keys()]);
  const missed=history?findMissed(history,selected,outcomes):[];
  const next=toHistory(run,outcomes,recordings);
  await saveHistory(historyDirectory,next);
  await rm(recordingDirectory,{recursive:true,force:true});
  const report={framework,total:outcomes.size,recorded:Object.keys(next.scenarios).length,selected:Object.fromEntries(selected),missed};
  await writeFile(reportPath,`${JSON.stringify(report,null,2)}\n`);
  const lines=summarize(framework,{total:outcomes.size,selected,missed});
  if(stepSummary)await appendFile(stepSummary,`### Catalog scenarios affected by this change\n\n${lines.map(line=>`- ${line.replaceAll('<','&lt;')}`).join('\n')}\n\n`);
  return lines;
}
