import type { DateDraft, DateRangeValue } from './types.js';
export type DateMode = 'single' | 'range';

/**
 * Calendar and DateInput fix their date mode at mount; `undefined` means the default, single.
 * A later different mode is a configuration error (specs/components/README.md#state-and-notifications),
 * so this throws the TypeError every adapter reports through its framework's error channel.
 */
export function assertDateModeUnchanged(component: 'Calendar' | 'DateInput', mounted: DateMode | undefined, current: DateMode | undefined): void {
  const was = mounted ?? 'single', now = current ?? 'single';
  if (now !== was) throw new TypeError(`${component} date mode cannot change after mount (mounted ${was}, received ${now}).`);
}

export function isCommittableDate(value: DateDraft): value is string | null | DateRangeValue {
  return value === null || typeof value === 'string' || (value.start === null) === (value.end === null);
}

export function dateRange(start: string, end: string): DateRangeValue {
  return start && end ? { start, end } : { start: null, end: null };
}
