import { describe, expect, it } from 'vitest';
import { assertDateModeUnchanged } from './date-mode.js';

describe('date mode after mount', () => {
  it.each([
    ['single', 'single'], ['range', 'range'], [undefined, 'single'], ['single', undefined], [undefined, undefined],
  ] as const)('%s then %s is the same mode', (mounted, current) => {
    expect(() => assertDateModeUnchanged('Calendar', mounted, current)).not.toThrow();
  });
  it.each([
    ['single', 'range'], ['range', 'single'], [undefined, 'range'], ['range', undefined],
  ] as const)('%s then %s is a configuration TypeError naming the date mode', (mounted, current) => {
    expect(() => assertDateModeUnchanged('DateInput', mounted, current)).toThrow(TypeError);
    expect(() => assertDateModeUnchanged('DateInput', mounted, current)).toThrow(/^DateInput date mode cannot change after mount/);
  });
});
