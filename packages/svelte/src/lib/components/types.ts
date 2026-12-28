import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes, HTMLInputAttributes } from 'svelte/elements';
export type { DateRangeValue, SelectOption, ValueChangeDetails, OpenChangeDetails } from '@unofficial-krds/contracts';
import type { ControlledOpen, ControlledValue, DateRangeValue, SelectOption, ValueChangeDetails } from '@unofficial-krds/contracts';
export type Locale = 'ko-KR' | 'en-US';
export type DateValue = string | null | DateRangeValue;
export interface ButtonProps extends HTMLButtonAttributes {
    element?: HTMLButtonElement | null;
    variant?: 'primary' | 'secondary' | 'tertiary' | 'text' | 'icon';
    size?: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
    children?: Snippet;
}
export type NativeSelectProps = ControlledValue<string> & {
    options: SelectOption[];
    id?: string;
    label?: string;
    hint?: string;
    error?: string;
    name?: string;
    form?: string;
    required?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    size?: 'small' | 'medium' | 'large';
    'aria-label'?: string;
    'aria-labelledby'?: string;
};
export interface ModalTriggerContext {
    open: (event?: Event) => void;
    expanded: boolean;
    controls: string;
}
export interface ModalContentContext {
    close: () => void;
}
export type ModalProps = ControlledOpen & {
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
    children?: Snippet<[
        ModalContentContext
    ]>;
    actions?: Snippet<[
        ModalContentContext
    ]>;
    closeOnOutsideClick?: boolean;
    showCloseButton?: boolean;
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
export type TabsProps = ControlledValue<string> & {
    items: TabItem[];
    activationMode?: 'manual' | 'automatic';
    orientation?: 'horizontal' | 'vertical';
    label?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    id?: string;
};
export interface CalendarTranslations {
    previousMonth: string;
    nextMonth: string;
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
    months: string[];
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
export type DateBaseProps = ControlledValue<DateValue> & {
    mode?: 'single' | 'range';
    min?: string;
    max?: string;
    disabled?: boolean;
    locale?: Locale;
    referenceDate?: string;
    today?: string;
};
export type CalendarProps = DateBaseProps & {
    label?: string;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    translations?: Partial<CalendarTranslations>;
    required?: boolean;
    onConfirm?: (details: ValueChangeDetails<DateValue>) => void;
    onCancel?: () => void;
    id?: string;
};
export type DateInputProps = DateBaseProps & {
    id?: string;
    name?: string;
    form?: string;
    required?: boolean;
    label: string;
    hint?: string;
    error?: string;
    invalid?: boolean;
    autocomplete?: HTMLInputAttributes['autocomplete'];
    withCalendar?: boolean;
    translations?: Partial<DateInputTranslations>;
};
