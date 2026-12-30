import {basename} from 'node:path';

export function unexecutedFiles(selected,summary){
  const executed=new Set((summary.testResults??[]).filter(file=>file.assertionResults?.some(result=>['passed','failed'].includes(result.status))).map(file=>basename(file.name)));
  return selected.filter(name=>!executed.has(name));
}
