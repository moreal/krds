import { describe, expect, it } from 'vitest';
import { pageWindow } from './page-window.js';

const shown = (pageCount: number, page: number, narrow: boolean) => pageWindow(pageCount, page, narrow).map(item => typeof item === 'number' ? String(item) : '…').join(' ');
describe('page window', () => {
  it('reproduces the KRDS guide example: page 4 of 99 (component_03_06 L1461-1474)', () => expect(shown(99, 4, false)).toBe('1 2 3 4 5 6 7 8 … 99'));
  it.each([
    [1, 1, '1'], [11, 6, '1 2 3 4 5 6 7 8 9 10 11'],
    [12, 1, '1 2 3 4 5 6 7 8 … 12'], [12, 6, '1 … 3 4 5 6 7 8 9 … 12'], [12, 12, '1 … 5 6 7 8 9 10 11 12'],
    [30, 15, '1 … 12 13 14 15 16 17 18 … 30'], [99, 1, '1 2 3 4 5 6 7 8 … 99'], [99, 5, '1 2 3 4 5 6 7 8 … 99'],
    [99, 6, '1 … 3 4 5 6 7 8 9 … 99'], [99, 95, '1 … 92 93 94 95 96 97 98 99'], [99, 99, '1 … 92 93 94 95 96 97 98 99'],
  ])('wide screen, %i pages, page %i: at most 11 items (L1076-1077)', (pageCount, page, expected) => expect(shown(pageCount, page, false)).toBe(expected));
  it.each([
    [7, 4, '1 2 3 4 5 6 7'], [8, 1, '1 2 3 4 … 8'], [12, 6, '1 … 5 6 7 … 12'],
    [30, 1, '1 2 3 4 … 30'], [30, 6, '1 … 5 6 7 … 30'], [30, 15, '1 … 14 15 16 … 30'], [30, 30, '1 … 27 28 29 30'],
  ])('narrow screen, %i pages, page %i: at most 7 items (L1108)', (pageCount, page, expected) => expect(shown(pageCount, page, true)).toBe(expected));
  it('always shows the first and last page, the current page, and never more than the cap', () => {
    for (const narrow of [false, true]) for (let pageCount = 1; pageCount <= 40; pageCount++) for (let page = 1; page <= pageCount; page++) {
      const items = pageWindow(pageCount, page, narrow), numbers = items.filter(item => typeof item === 'number');
      expect(items.length).toBeLessThanOrEqual(narrow ? 7 : 11);
      expect(numbers).toContain(1); expect(numbers).toContain(pageCount); expect(numbers).toContain(page);
      expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
    }
  });
  it('names the two gaps distinctly so they can key list items', () => expect(pageWindow(30, 15, true).filter(item => typeof item !== 'number')).toEqual(['start-gap', 'end-gap']));
});
