import {writeFile} from 'node:fs/promises';
import {join} from 'node:path';

export async function recordExecutedCode(page,{directory,id}) {
  const scriptLoads=new Map();let otherPages=false;
  page.on('response',response=>{if(response.request().resourceType()==='script')scriptLoads.set(response.url(),(scriptLoads.get(response.url())??0)+1);});
  page.context().on('page',()=>{otherPages=true;});
  await page.coverage.startJSCoverage({resetOnNavigation:false});
  async function read() {
    const entries=await page.coverage.stopJSCoverage();
    const scripts=entries.map(({url,functions})=>({path:new URL(url).pathname,ranges:functions.flatMap(item=>item.ranges.map(range=>[range.startOffset,range.endOffset,range.count?1:0]))}));
    const everyLoadRecorded=scriptLoads.size>0&&[...scriptLoads].every(([url,loads])=>entries.filter(entry=>entry.url===url).length>=loads);
    return {complete:everyLoadRecorded&&!otherPages,scripts};
  }
  return async()=>{
    const recording=await read().catch(error=>({complete:false,error:String(error),scripts:[]}));
    await writeFile(join(directory,`${id.replace('/','__')}.json`),JSON.stringify(recording));
  };
}
