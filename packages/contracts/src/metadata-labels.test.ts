import { expect, it } from 'vitest';
import { metadataLabels } from './metadata-labels.js';

it('lists each metadata label once in the order the items give them', () => {
  expect(metadataLabels([
    { metadata: [{ label: '담당 기관', value: '한빛구청' }] },
    { metadata: [{ label: '신청 기간', value: null }, { label: '담당 기관', value: null }] },
  ])).toEqual(['담당 기관', '신청 기간']);
});
