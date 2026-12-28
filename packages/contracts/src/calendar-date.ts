import { assertValidDate, daysInMonth, formatIsoDate, parseIsoDate } from './date.js';
import type { DateParts } from './types.js';

type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

function dateParts(input: string | DateParts): DateParts {
  if (typeof input === 'string') {
    const parts = parseIsoDate(input);
    if (parts === null) throw new RangeError('Expected a strict Gregorian YYYY-MM-DD date.');
    return parts;
  }
  assertValidDate(input);
  return input;
}

function daysBeforeYear(year: number): number {
  const previous = year - 1;
  return previous * 365 + Math.floor(previous / 4) - Math.floor(previous / 100) + Math.floor(previous / 400);
}

function ordinal(parts: DateParts): number {
  let result = daysBeforeYear(parts.year) + parts.day - 1;
  for (let month = 1; month < parts.month; month++) result += daysInMonth(parts.year, month);
  return result;
}

const lastOrdinal = daysBeforeYear(10000) - 1;
const weekdayOfFirstOrdinal: Weekday = 1;

function weekdayOfOrdinal(value: number): Weekday {
  return ((value + weekdayOfFirstOrdinal) % 7) as Weekday;
}
const lastMonthIndex = 9999 * 12 - 1;

function fromOrdinal(value: number): string {
  let low = 1;
  let high = 10000;
  while (low + 1 < high) {
    const middle = Math.floor((low + high) / 2);
    if (daysBeforeYear(middle) <= value) low = middle;
    else high = middle;
  }
  let remaining = value - daysBeforeYear(low);
  let month = 1;
  while (remaining >= daysInMonth(low, month)) {
    remaining -= daysInMonth(low, month);
    month++;
  }
  return formatIsoDate({ year: low, month, day: remaining + 1 });
}

function assertDelta(delta: number): void {
  if (!Number.isSafeInteger(delta)) throw new RangeError('Date arithmetic requires a safe integer delta.');
}

/** Sunday=0 through Saturday=6; no Date, timestamp, locale or timezone conversion. */
export function weekday(input: string | DateParts): Weekday {
  return weekdayOfOrdinal(ordinal(dateParts(input)));
}

/** Return null for valid arithmetic outside years 1–9999; invalid arguments throw RangeError. */
export function addDays(input: string | DateParts, delta: number): string | null {
  const current = ordinal(dateParts(input));
  assertDelta(delta);
  if (delta < -current || delta > lastOrdinal - current) return null;
  return fromOrdinal(current + delta);
}

/** Calendar-month arithmetic clamps the day to the real final day of the target month. */
export function addMonths(input: string | DateParts, delta: number): string | null {
  const parts = dateParts(input);
  assertDelta(delta);
  const current = (parts.year - 1) * 12 + parts.month - 1;
  if (delta < -current || delta > lastMonthIndex - current) return null;
  const target = current + delta;
  const year = Math.floor(target / 12) + 1;
  const month = target % 12 + 1;
  return formatIsoDate({ year, month, day: Math.min(parts.day, daysInMonth(year, month)) });
}

/** Exactly six Sunday-first weeks, retaining adjacent dates and null-padding year boundaries. */
export function calendarMonthGrid(referenceDate: string): ReadonlyArray<string | null> {
  if (typeof referenceDate !== 'string') throw new RangeError('Month grid requires an ISO reference date.');
  const reference = dateParts(referenceDate);
  const first = { year: reference.year, month: reference.month, day: 1 };
  const firstOrdinal = ordinal(first);
  const start = firstOrdinal - weekdayOfOrdinal(firstOrdinal);
  return Array.from({ length: 42 }, (_, index) => {
    const value = start + index;
    return value < 0 || value > lastOrdinal ? null : fromOrdinal(value);
  });
}

export type CalendarSwitch = 'year' | 'month';
export interface CalendarSwitchOption {
  /** First day of the month the calendar displays once this option is chosen. */
  date: string;
  selected: boolean;
  disabled: boolean;
}
const switchYearReach = 100;

/** Options of the KRDS year and month switches: selectable years within a century of the displayed month, and all twelve months. */
export function calendarSwitchOptions(kind: CalendarSwitch, displayed: string, min = '0001-01-01', max = '9999-12-31'): readonly CalendarSwitchOption[] {
  const { year, month } = dateParts(displayed);
  const first = dateParts(min);
  const last = dateParts(max);
  const monthStart = (parts: { year: number; month: number }) => formatIsoDate({ ...parts, day: 1 });
  const lowest = monthStart(first);
  const highest = monthStart(last);
  if (kind === 'month') return Array.from({ length: 12 }, (_, index) => {
    const date = monthStart({ year, month: index + 1 });
    return { date, selected: index + 1 === month, disabled: date < lowest || date > highest };
  });
  const from = Math.max(first.year, year - switchYearReach);
  const to = Math.min(last.year, year + switchYearReach);
  return Array.from({ length: Math.max(0, to - from + 1) }, (_, index) => {
    const target = monthStart({ year: from + index, month });
    return { date: target < lowest ? lowest : target > highest ? highest : target, selected: from + index === year, disabled: false };
  });
}

/** Index that a listbox key moves to, or null when the key does not move the focus. */
export function listboxTarget(key: string, index: number, count: number): number | null {
  if (!count) return null;
  switch (key) {
    case 'ArrowDown': return Math.min(count - 1, index + 1);
    case 'ArrowUp': return Math.max(0, index - 1);
    case 'Home': return 0;
    case 'End': return count - 1;
    default: return null;
  }
}
