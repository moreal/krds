import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {siheomScenarioExclusions,siheomScenarios} from '../../dist/siheom/index.js';

const readCatalog=name=>JSON.parse(readFileSync(new URL(`../../../../catalog/${name}`,import.meta.url),'utf8'));
const cases=[...readCatalog('full-catalog-scenarios.json').cases,...readCatalog('fixture-cases.json').cases];
const step=()=>({});
const everyStep=new Proxy({},{get:()=>step});
const kit={actions:everyStep,assertions:new Proxy({},{get:(_,name)=>name==='not'?everyStep:step}),query:everyStep};
const scenarios=siheomScenarios(kit);

test('every component has a siheom scenario or a stated reason for having none',()=>{
  const covered=new Set(scenarios.map(({componentId})=>componentId)),excluded=Object.keys(siheomScenarioExclusions);
  const components=[...new Set(cases.map(({componentId})=>componentId))];
  assert.deepEqual(components.filter(id=>!covered.has(id)&&!excluded.includes(id)),[]);
  assert.deepEqual(excluded.filter(id=>covered.has(id)||!components.includes(id)),[]);
});

test('every siheom scenario opens an existing case and has a distinct name',()=>{
  const known=new Set(cases.map(({componentId,caseId})=>`${componentId}/${caseId}`));
  assert.deepEqual(scenarios.filter(({componentId,caseId})=>!known.has(`${componentId}/${caseId}`)),[]);
  const names=scenarios.map(({componentId,caseId,behavior})=>`${componentId}/${caseId} ${behavior}`);
  assert.equal(new Set(names).size,names.length);
});
