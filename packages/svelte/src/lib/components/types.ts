import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes, HTMLInputAttributes } from 'svelte/elements';
export type { DateRangeValue, SelectOption, ValueChangeDetails, OpenChangeDetails } from '@unofficial-krds/contracts';
import type { AccessibleName, ActionName, CalendarSelection, ControlledOpen, ControlledValue, DateRangeValue, DateSelection, ModalExit, MonthNames, SelectOption, ValueChangeDetails, WeekdayNames } from '@unofficial-krds/contracts';
export type Locale = 'ko-KR' | 'en-US';
export type DateValue = string | null | DateRangeValue;
export type ButtonProps = HTMLButtonAttributes & ActionName<Snippet> & {
    element?: HTMLButtonElement | null;
    size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
};
export type NativeSelectProps = ControlledValue<string> & AccessibleName<string> & {
    label?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    options: readonly SelectOption[];
    id?: string;
    hint?: string;
    error?: string;
    name?: string;
    form?: string;
    required?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    size?: 'small' | 'medium' | 'large';
};
export interface ModalTriggerContext {
    open: (event?: Event) => void;
    expanded: boolean;
    controls: string;
}
export interface ModalContentContext {
    close: () => void;
}
export type ModalProps = ControlledOpen & ModalExit<Snippet<[ModalContentContext]>, Snippet<[ModalContentContext]>> & {
    trigger?: Snippet<[
        ModalTriggerContext
    ]>;
    title: string;
    /** Id of the element naming the dialog; defaults to the Modal's own title. */
    titleId?: string;
    id?: string;
    description?: string;
    /** Id of the element describing the dialog; defaults to the Modal's own description. */
    descriptionId?: string;
    closeOnOutsideClick?: boolean;
    closeLabel?: string;
    initialFocusId?: string;
    returnFocusId?: string;
    locale?: Locale;
};
export interface TabItem {
    value: string;
    label: string;
    disabled?: boolean;
    panel?: Snippet;
    content?: string;
}
export type TabsProps = ControlledValue<string> & AccessibleName<string> & {
    label?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    items: readonly TabItem[];
    activationMode?: 'manual' | 'automatic';
    orientation?: 'horizontal' | 'vertical';
    id?: string;
};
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
    months: MonthNames;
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
export interface DateBaseProps {
    min?: string;
    max?: string;
    disabled?: boolean;
    locale?: Locale;
}
export type CalendarProps = CalendarSelection & DateBaseProps & AccessibleName<string> & {
    label?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    referenceDate?: string;
    today?: string;
    translations?: Partial<CalendarTranslations>;
    required?: boolean;
    onConfirm?: (details: ValueChangeDetails<DateValue>) => void;
    onCancel?: () => void;
    id?: string;
};
export type DateInputProps = DateSelection & DateBaseProps & (
    | { withCalendar?: true; referenceDate?: string; today?: string; }
    | { withCalendar: false; referenceDate?: never; today?: never; }
) & {
    id?: string;
    name?: string;
    form?: string;
    required?: boolean;
    label: string;
    hint?: string;
    error?: string;
    invalid?: boolean;
    autocomplete?: HTMLInputAttributes['autocomplete'];
    translations?: Partial<DateInputTranslations>;
};
