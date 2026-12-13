export type PageWindowItem = number | 'start-gap' | 'end-gap';
/**
 * The number links a pagination shows, in order. KRDS component_03_06 L1076-1077, L1108: at most 11 items
 * counting ellipses on a wide screen and 7 on a narrow one; the first and last page always show (L894-897).
 * The run around the current page keeps its length at the edges, as in the guide example (L1461-1474:
 * page 4 of 99 shows 1 to 8, an ellipsis and 99).
 */
export function pageWindow(pageCount: number, page: number, narrow: boolean): PageWindowItem[] {
  const budget = narrow ? 7 : 11;
  if (pageCount <= budget) return Array.from({length: pageCount}, (_, index) => index + 1);
  const run = budget - 4, last = Math.min(pageCount - 1, Math.max(2, page - (run - 1) / 2) + run - 1), first = Math.max(2, last - run + 1);
  return [1, ...(first > 2 ? ['start-gap' as const] : []), ...Array.from({length: last - first + 1}, (_, index) => first + index), ...(last < pageCount - 1 ? ['end-gap' as const] : []), pageCount];
}
