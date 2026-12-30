import {availableParallelism} from 'node:os';
import {join,resolve} from 'node:path';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {summarizeContract} from './testing/results.mjs';
import {summarizeCatalogContract} from './testing/catalog-results.mjs';
import {selectOptions} from './testing/selection.mjs';
import {requiresNativeVisibility} from './testing/catalog-browser-runtime.mjs';
import {compareWithHistory,recordedFrameworks} from './testing/executed-code-history.mjs';
import {root,fixtureDist,serveProduction,reportDirectory,writeReport,runSelected} from './testing/support.mjs';
const directory=await reportDirectory('contract');const report={kind:'contract',mode:'pilot',results:[]};
try {
  const options=selectOptions(process.argv.slice(2),'contract');report.mode=options.probe?'probe':options.catalog?'catalog':'pilot';
  const manifest=JSON.parse(await readFile(join(root,options.catalog?'catalog/full-catalog-scenarios.json':'catalog/fixture-cases.json'),'utf8'));
  if(!options.probe && !manifest.cases.some(item=>(!options.component || item.componentId===options.component) && (!options.caseId || item.caseId===options.caseId))) throw new Error('Zero required scenarios selected');
  for(const framework of options.frameworks) {
    let server;
    try {
      const frameworkDirectory=join(directory,framework);await mkdir(frameworkDirectory);
      const navigation=options.catalog?{ledger:join(frameworkDirectory,'navigation-responses.ndjson'),snapshot:join(frameworkDirectory,'navigation-artifact.json')}:null;
      const historyRoot=options.catalog&&options.automated&&!options.component&&!options.caseId&&options.browser==='chromium'&&recordedFrameworks.has(framework)&&process.env.KRDS_EXECUTED_CODE_HISTORY;
      const recordingDirectory=join(frameworkDirectory,'executed-code');
      if(historyRoot)await mkdir(recordingDirectory);
      server=await serveProduction(await fixtureDist(framework),{fixture:true,...(navigation?{responseLedger:navigation.ledger}:{})});
      if(navigation)await writeFile(navigation.snapshot,JSON.stringify(server.snapshot,null,2)+'\n');
      const result=await runSelected(['exec','playwright','test','--config',join(root,options.catalog?'tools/testing/catalog.config.ts':'playwright.config.ts'),'--project',options.browser],{browserName:options.browser,...(options.catalog?{timeoutMs:1800000}:{}),env:{KRDS_FRAMEWORK:framework,KRDS_FIXTURE_ORIGIN:server.origin,KRDS_REPORT_DIR:frameworkDirectory,KRDS_TEST_MODE:report.mode,KRDS_COMPONENT:options.component??'',KRDS_CASE:options.caseId??'',KRDS_CATALOG_RETRIES:options.automated?'2':'0',KRDS_CATALOG_WORKERS:options.automated?String(Math.min(4,availableParallelism())):'1',KRDS_SKIP_NATIVE_VISIBILITY:options.automated?'1':'0',KRDS_EXECUTED_CODE_DIRECTORY:historyRoot?recordingDirectory:'',...(navigation?{KRDS_NAVIGATION_LEDGER:navigation.ledger,KRDS_NAVIGATION_SNAPSHOT:navigation.snapshot}:{})},log:join(frameworkDirectory,'command.log')});
      const document=JSON.parse(await readFile(join(frameworkDirectory,'playwright.json'),'utf8'));
      const measured=(options.catalog?summarizeCatalogContract:summarizeContract)(document);
      if(historyRoot) {
        const outcomes=new Map(measured.tests.map(test=>[test.title.slice(`${framework} catalog `.length),test.classification]));
        const lines=await compareWithHistory({framework,root,snapshot:server.snapshot,outcomes,recordingDirectory,historyDirectory:resolve(root,historyRoot,framework),reportPath:join(frameworkDirectory,'executed-code.json'),stepSummary:process.env.GITHUB_STEP_SUMMARY})
          .catch(error=>[`${framework}: the executed code could not be compared: ${error.stack}`]);
        for(const line of lines)console.log(line);
      }
      const retried=[];(function visit(suite){for(const spec of suite.specs??[])for(const test of spec.tests??[])if((test.results?.length??0)>1&&test.results.at(-1).status==='passed')retried.push(spec.title);for(const child of suite.suites??[])visit(child);})({suites:document.suites??[]});
      const windowed=options.automated?manifest.cases.filter(item=>(!options.component||item.componentId===options.component)&&(!options.caseId||item.caseId===options.caseId)&&requiresNativeVisibility(item)).map(item=>`${item.componentId}/${item.caseId}`):[];
      if(windowed.length)console.log(`${framework}: ${windowed.length} scenario(s) need a visible browser window and were not run (--automated): ${windowed.join('; ')}`);
      if(retried.length)console.log(`${framework}: ${retried.length} scenario(s) passed only after a retry: ${retried.join('; ')}`);
      const manualRequired=measured.tests.filter(test=>test.classification==='manual-required').length;
      const automatedPass=options.automated&&measured.status==='failed'&&manualRequired>0&&measured.tests.every(test=>['passed','manual-required'].includes(test.classification))&&measured.tests.some(test=>test.classification==='passed');
      const summary=automatedPass?{...measured,status:'passed',manualRequired,automatedOnly:true,retried,notRunNeedsWindow:windowed}:{...measured,retried,notRunNeedsWindow:windowed};
      if(automatedPass)console.log(`${framework}: ${manualRequired} scenario(s) need manual review and were not counted as failures (--automated).`);
      report.results.push({framework,origin:server.origin,artifactSnapshot:server.snapshot,...summary,status:result.code===0||automatedPass?summary.status:summary.status==='passed'?'infrastructure-failed':summary.status,exitCode:result.code,evidence:frameworkDirectory,canonicalSelection:!options.probe&&!options.catalog,sourceCandidate:options.catalog?'catalog/full-catalog-scenarios.json':null,coverageAwarded:false});
    } catch(error) {report.results.push({framework,status:'infrastructure-failed',error:String(error)});}
    finally {await server?.close();}
  }
} catch(error) {report.error=String(error);}
await writeReport(directory,report);if(report.error || !report.results.length || report.results.some(result=>result.status!=='passed'))process.exitCode=1;
