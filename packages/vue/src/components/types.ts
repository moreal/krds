import type { DateRangeValue, SelectOption, ValueChangeDetails, OpenChangeDetails } from '@unofficial-krds/contracts';
export type { DateRangeValue, SelectOption, ValueChangeDetails, OpenChangeDetails };
export type DateValue = string | null | DateRangeValue;
export type DateMode = 'single' | 'range';
export type DateSelectionProps =
    | { mode?: 'single'; value?: string | null; modelValue?: never; defaultValue?: never; }
    | { mode?: 'single'; value?: never; modelValue?: string | null; defaultValue?: never; }
    | { mode?: 'single'; value?: never; modelValue?: never; defaultValue?: string | null; }
    | { mode: 'range'; value?: DateRangeValue; modelValue?: never; defaultValue?: never; }
    | { mode: 'range'; value?: never; modelValue?: DateRangeValue; defaultValue?: never; }
    | { mode: 'range'; value?: never; modelValue?: never; defaultValue?: DateRangeValue; };
export interface TabItem {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface DateInputTranslations {
    startLabel: string;
    endLabel: string;
    formatHint: string;
    openCalendar: string;
    calendarTitle: string;
    requiredError: string;
    formatError: string;
    incompleteRangeError: string;
    orderError: string;
    minError: string;
    maxError: string;
}
export interface CalendarTranslations {
    previousMonth: string;
    nextMonth: string;
    yearSelect: string;
    monthSelect: string;
    yearLabel: string;
    monthOptionLabel: string;
    today: string;
    clear: string;
    cancel: string;
    confirm: string;
    selected: string;
    unavailable: string;
    adjacentMonth: string;
    dateLabel: string;
    visibleDayLabel: string;
    monthLabel: string;
    startLabel: string;
    endLabel: string;
    weekdays: string[];
    weekdayLabels: string[];
    months: string[];
}
