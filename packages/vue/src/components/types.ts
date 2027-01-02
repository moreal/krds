import type { DateRangeValue, MonthNames, SelectOption, ValueChangeDetails, OpenChangeDetails, WeekdayNames } from '@unofficial-krds/contracts';
export type { DateRangeValue, SelectOption, ValueChangeDetails, OpenChangeDetails };
export type DateValue = string | null | DateRangeValue;
export type DateMode = 'single' | 'range';
export type DateSelectionProps =
    | { mode?: 'single'; value?: string | null; modelValue?: never; defaultValue?: never; onValueChange: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode?: 'single'; value?: never; modelValue?: string | null; defaultValue?: never; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode?: 'single'; value?: never; modelValue?: never; defaultValue?: string | null; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode: 'range'; value?: DateRangeValue; modelValue?: never; defaultValue?: never; onValueChange: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode: 'range'; value?: never; modelValue?: DateRangeValue; defaultValue?: never; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode: 'range'; value?: never; modelValue?: never; defaultValue?: DateRangeValue; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; };
export type CalendarSelectionProps =
    | DateSelectionProps
    | { mode?: 'single'; value: string | null; modelValue?: never; defaultValue?: never; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; onConfirm: (detail: ValueChangeDetails<DateValue>) => void; }
    | { mode: 'range'; value: DateRangeValue; modelValue?: never; defaultValue?: never; onValueChange?: (detail: ValueChangeDetails<DateValue>) => void; onConfirm: (detail: ValueChangeDetails<DateValue>) => void; };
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
    weekdays: WeekdayNames;
    weekdayLabels: WeekdayNames;
    months: MonthNames;
}
