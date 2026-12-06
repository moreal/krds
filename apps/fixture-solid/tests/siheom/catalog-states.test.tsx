import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from '../render';
import { fullCatalogStoryCases } from '@unofficial-krds/test-contracts';
import { FixtureApp } from '../../src/fixture-app';
for(const componentId of new Set(fullCatalogStoryCases.map(item=>item.componentId))){
 test(`${componentId} native host initializes the frozen first outcome through supported siheom`,async()=>{
  render(()=><FixtureApp componentId={componentId} caseId="outcome-01"/>);
  await expect.element(page.getByRole('status',{name:'Fixture health'})).toHaveTextContent('ready');
  expect(window.__KRDS_FIXTURE__?.framework).toBe('solid');
  expect(window.__KRDS_FIXTURE__?.readEvents()).toEqual([]);
 });
}
