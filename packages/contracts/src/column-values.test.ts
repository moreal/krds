import { expect, it } from 'vitest';
import { columnValues } from './column-values.js';

const columns = [{ id: 'agency', label: '담당 기관' }, { id: 'period', label: '신청 기간' }];

it('gives every item the same columns in the same order', () => {
  expect(columnValues(columns, { metadata: { period: '상시', agency: '한빛구청' } })).toEqual([
    { id: 'agency', label: '담당 기관', value: '한빛구청' },
    { id: 'period', label: '신청 기간', value: '상시' },
  ]);
});

it('reads a value missing from loaded data as null and ignores an unknown column', () => {
  expect(columnValues(columns, { metadata: { agency: '한빛구청', phone: '02-0000-0000' } }).map(({ value }) => value)).toEqual(['한빛구청', null]);
});
