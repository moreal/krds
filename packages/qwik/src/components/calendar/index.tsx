import { useKrdsEnvironment } from '../../providers';
import { $, component$, useConstant, useComputed$, useId, useOnDocument, useSignal, useTask$, useVisibleTask$, type JSXChildren, type QRL } from '@builder.io/qwik';
import { assertDateModeUnchanged, calendarMonthGrid, calendarSwitchOptions, isCommittableDate, listboxTarget, parseIsoDate } from '@unofficial-krds/contracts';
import type { AccessibleName, CalendarSelection, CalendarSwitch, DateDraft, ValueChangeDetails } from '@unofficial-krds/contracts';
import type { NativeContract } from '../../internal/catalog';
import { attrs, controlMode, copyValue, dateConfig, emptyValue, endpoints, interpolate, notifyDate, sameValue, validateValue, type DateValue, type Locale } from '../../internal/behavior';
import { initializeKeyboardBoundary, preventCalendarNavigation, preventCalendarSwitchKeys } from '../../internal/event-props';
import { afterRender } from '../../internal/catalog';
import { calendarTranslations, dayName, dayState, initialMonth, monthTarget, navigationTarget, selectedDate, switchLabel, type CalendarTranslations } from './model';
export type { CalendarTranslations } from './model';
export type CalendarProps = NativeContract<CalendarSelection> & AccessibleName<JSXChildren> & {
    label?: JSXChildren;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    id?: string;
    onConfirm$?: QRL<(details: ValueChangeDetails<DateValue>) => void>;
    onCancel$?: QRL<() => void>;
    min?: string;
    max?: string;
    disabled?: boolean;
    required?: boolean;
    locale?: Locale;
    translations?: Partial<CalendarTranslations>;
    referenceDate?: string;
    today?: string;
};
export const Calendar = component$<CalendarProps>((props) => {
    const environment = useKrdsEnvironment();
    useOnDocument('qinit', initializeKeyboardBoundary);
    const generated = useId(), id = props.id ?? `krds-calendar-${generated}`;
    const mounted = useConstant(() => ({ mode: props.mode, controlled: props.value !== undefined }));
    assertDateModeUnchanged('Calendar', mounted.mode, props.mode);
    controlMode(props.value, props.defaultValue, mounted.controlled);
    const range = mounted.mode === 'range', controlled = mounted.controlled;
    if (props.mode !== undefined && !['single', 'range'].includes(props.mode))
        throw new TypeError('Invalid date mode');
    if (!props.label && !props['aria-label'] && !props['aria-labelledby'])
        throw new TypeError('Calendar requires a label');
    const config = useComputed$(() => dateConfig(props));
    const initial = copyValue(validateValue(props.value !== undefined ? props.value : (props.defaultValue !== undefined ? props.defaultValue : emptyValue(range)), range, config.value.min, config.value.max));
    const internal = useSignal<DateValue>(initial), draft = useSignal<DateDraft>(copyValue(initial)), month = useSignal(initialMonth(initial, config.value));
    const committed = useComputed$(() => validateValue(controlled ? props.value! : internal.value, range, config.value.min, config.value.max));
    const t = useComputed$(() => calendarTranslations(props.locale ?? environment.locale, props.translations));
    useTask$(({ track }) => { const value = track(() => committed.value); draft.value = copyValue(value); month.value = initialMonth(value, config.value); });
    const focusDate = $(async (date: string) => { month.value = `${date.slice(0, 7)}-01`; await afterRender(); document.getElementById(id)?.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.focus(); });
    const activate = $(async (date: string) => {
        if (props.disabled || date < config.value.min || date > config.value.max)
            return;
        if (!range)
            draft.value = date;
        else {
            const [start, end] = endpoints(draft.value);
            draft.value = !start || end ? { start: date, end: null } : { start: date < start ? date : start, end: date > start ? date : start };
        }
        if (date.slice(0, 7) !== month.value.slice(0, 7))
            await focusDate(date);
    });
    const keydown = $(async (event: KeyboardEvent, element: HTMLButtonElement) => {
        if (props.disabled || event.isComposing || event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey)
            return;
        const target = navigationTarget(element.dataset.date!, event.key, event.shiftKey, config.value.min, config.value.max);
        if (target)
            await focusDate(target);
    });
    const opened = useSignal<CalendarSwitch | null>(null);
    const focusSelected = $(async (kind: CalendarSwitch) => {
        await afterRender();
        if (opened.value === kind)
            document.getElementById(id)?.querySelector<HTMLButtonElement>('[data-krds-part="option"][aria-selected="true"]')?.focus();
    });
    useVisibleTask$(({ cleanup }) => {
        const dropDownOf = (node: EventTarget | null) => {
            const dropDown = node instanceof Element ? node.closest<HTMLElement>('[data-krds-internal="drop-down"]') : null;
            return dropDown && document.getElementById(id)?.contains(dropDown) ? dropDown : null;
        };
        const click = (event: MouseEvent) => {
            const button = (event.target as Element).closest('button'), kind = (['year', 'month'] as const).find(kind => button?.id === `${id}-${kind}-switch`);
            if (!kind || button!.disabled)
                return;
            event.preventDefault();
            opened.value = opened.value === kind ? null : kind;
            if (opened.value)
                void focusSelected(kind);
        };
        const escape = (event: KeyboardEvent) => {
            const dropDown = dropDownOf(event.target);
            if (event.key !== 'Escape' || event.isComposing || event.keyCode === 229 || !opened.value || !dropDown)
                return;
            event.preventDefault();
            event.stopPropagation();
            opened.value = null;
            dropDown.querySelector<HTMLButtonElement>('[data-krds-part="switch"]')?.focus();
        };
        const pointerdown = (event: PointerEvent) => {
            if (!dropDownOf(event.target))
                opened.value = null;
        };
        const focusout = (event: FocusEvent) => {
            const dropDown = dropDownOf(event.target);
            if (dropDown && event.relatedTarget && !dropDown.contains(event.relatedTarget as Node))
                opened.value = null;
        };
        window.addEventListener('click', click, true);
        window.addEventListener('keydown', escape, true);
        window.addEventListener('pointerdown', pointerdown, true);
        window.addEventListener('focusout', focusout, true);
        cleanup(() => {
            window.removeEventListener('click', click, true);
            window.removeEventListener('keydown', escape, true);
            window.removeEventListener('pointerdown', pointerdown, true);
            window.removeEventListener('focusout', focusout, true);
        });
    }, { strategy: 'document-ready' });
    const switchKeydown = $((event: KeyboardEvent, element: HTMLElement) => {
        if (!opened.value || event.isComposing || event.keyCode === 229)
            return;
        const options = Array.from(element.querySelectorAll<HTMLButtonElement>('[data-krds-part="option"]:not(:disabled)'));
        const target = listboxTarget(event.key, options.indexOf(element.ownerDocument.activeElement as HTMLButtonElement), options.length);
        if (target !== null)
            options[target]!.focus();
    });
    const chooseMonth = $((date: string, element: HTMLElement) => {
        element.closest('[data-krds-internal="drop-down"]')?.querySelector<HTMLButtonElement>('[data-krds-part="switch"]')?.focus();
        opened.value = null;
        month.value = date;
    });
    const canConfirm = useComputed$(() => { const [start, end] = endpoints(draft.value); return !props.disabled && (start === null ? !props.required : start >= config.value.min && start <= config.value.max && (!range || end !== null && end >= config.value.min && end <= config.value.max)); });
    const confirm = $(async () => {
        const value = copyValue(draft.value);
        if (!canConfirm.value || !isCommittableDate(value))
            return;
        if (!sameValue(value, committed.value)) {
            if (!controlled)
                internal.value = copyValue(value);
            await notifyDate(props, value);
        }
        await props.onConfirm$?.({ value: copyValue(value) });
        if (controlled) {
            draft.value = copyValue(committed.value);
            month.value = initialMonth(committed.value, config.value);
        }
    });
    const grid = calendarMonthGrid(month.value), parts = parseIsoDate(month.value)!, heading = interpolate(t.value.monthLabel, { ...parts, monthName: t.value.months[parts.month - 1] });
    const previous = monthTarget(month.value, -1, config.value.min, config.value.max), next = monthTarget(month.value, 1, config.value.min, config.value.max);
    const dayOptions = { draft: draft.value, range, month: month.value, today: props.today, disabled: props.disabled, min: config.value.min, max: config.value.max };
    return <div id={id} dir={environment.direction} role="group" aria-label={props['aria-label']} aria-labelledby={props['aria-labelledby'] ?? (props.label ? `${id}-label` : undefined)} {...attrs('calendar', 'root')}>
  {props.label && <div id={`${id}-label`}>{props.label}</div>}
  <div {...attrs('calendar', 'header')}>
   <button type="button" tabIndex={0} aria-label={t.value.previousMonth} disabled={props.disabled || !previous} {...attrs('calendar', 'previous', props.disabled || !previous ? 'disabled' : '')} onClick$={() => {
            const target = monthTarget(month.value, -1, config.value.min, config.value.max);
            if (!props.disabled && target)
                month.value = target;
        }}>‹</button>
   <div data-krds-component="calendar" data-krds-internal="switch-wrap">{(['year', 'month'] as const).map(kind => {
            const open = opened.value === kind && !props.disabled, name = kind === 'year' ? t.value.yearSelect : t.value.monthSelect;
            return <div key={kind} data-krds-component="calendar" data-krds-internal="drop-down" onKeyDown$={[preventCalendarSwitchKeys, switchKeydown]}>
    <button id={`${id}-${kind}-switch`} type="button" tabIndex={0} role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-${kind}-select` : undefined} aria-label={name} disabled={props.disabled} {...attrs('calendar', 'switch', open ? 'open' : '')} onClick$={event => {
                    if (event.defaultPrevented)
                        return;
                    opened.value = kind;
                    return focusSelected(kind);
                }}>{switchLabel(kind, month.value, t.value)}</button>
    {open && <ul id={`${id}-${kind}-select`} role="listbox" tabIndex={-1} aria-label={name} {...attrs('calendar', 'select')}>{calendarSwitchOptions(kind, month.value, config.value.min, config.value.max).map(option => <li key={option.date} role="none"><button type="button" role="option" aria-selected={option.selected} tabIndex={-1} disabled={option.disabled} {...attrs('calendar', 'option', [option.selected && 'selected', option.disabled && 'disabled'].filter(Boolean).join(' '))} onClick$={(_, element) => chooseMonth(option.date, element)}>{switchLabel(kind, option.date, t.value)}</button></li>)}</ul>}
   </div>;
        })}</div>
   <button type="button" tabIndex={0} aria-label={t.value.nextMonth} disabled={props.disabled || !next} {...attrs('calendar', 'next', props.disabled || !next ? 'disabled' : '')} onClick$={() => {
            const target = monthTarget(month.value, 1, config.value.min, config.value.max);
            if (!props.disabled && target)
                month.value = target;
        }}>›</button>
  </div>
  <div data-krds-component="calendar" data-krds-internal="table-scroll" role="region" aria-labelledby={`${id}-heading`} tabIndex={0}>
   <h2 id={`${id}-heading`} aria-live="polite" aria-atomic="true" {...attrs('calendar', 'heading')}>{heading}</h2>
   <table aria-labelledby={`${id}-heading`} {...attrs('calendar', 'table')}><thead><tr>{t.value.weekdays.map((name, index) => <th key={index} scope="col" aria-label={name} {...attrs('calendar', 'weekday')}>{t.value.weekdayShort[index]}</th>)}</tr></thead>
    <tbody>{[0, 1, 2, 3, 4, 5].map(row => <tr key={row}>{grid.slice(row * 7, row * 7 + 7).map((date, column) => <td key={column} {...attrs('calendar', 'cell')}>{date && <button type="button" tabIndex={props.disabled || date < config.value.min || date > config.value.max ? -1 : 0} data-date={date} aria-label={dayName(date, dayOptions, t.value)} aria-current={date === props.today ? 'date' : undefined} aria-pressed={selectedDate(date, draft.value, range)} disabled={props.disabled || date < config.value.min || date > config.value.max} {...attrs('calendar', 'day', dayState(date, dayOptions))} onKeyDown$={[preventCalendarNavigation, keydown]} onClick$={() => activate(date)}>{interpolate(t.value.visibleDayLabel, { ...parseIsoDate(date)! })}</button>}</td>)}</tr>)}</tbody>
   </table>
  </div>
  <div {...attrs('calendar', 'footer')}>
   {props.today && <button type="button" tabIndex={0} {...attrs('calendar', 'today', props.disabled || props.today < config.value.min || props.today > config.value.max ? 'disabled' : '')} disabled={props.disabled || props.today < config.value.min || props.today > config.value.max} onClick$={() => {
                if (!props.disabled && props.today && props.today >= config.value.min && props.today <= config.value.max)
                    return focusDate(props.today);
            }}>{t.value.today}</button>}
   {!props.required && <button type="button" tabIndex={0} {...attrs('calendar', 'clear', props.disabled ? 'disabled' : '')} disabled={props.disabled} onClick$={() => {
                if (!props.disabled)
                    draft.value = emptyValue(range);
            }}>{t.value.clear}</button>}
   <button type="button" tabIndex={0} {...attrs('calendar', 'cancel', props.disabled ? 'disabled' : '')} disabled={props.disabled} onClick$={async () => {
            if (props.disabled)
                return;
            draft.value = copyValue(committed.value);
            month.value = initialMonth(committed.value, config.value);
            await props.onCancel$?.();
        }}>{t.value.cancel}</button>
   <button type="button" tabIndex={0} {...attrs('calendar', 'confirm', canConfirm.value ? '' : 'disabled')} disabled={!canConfirm.value} onClick$={confirm}>{t.value.confirm}</button>
  </div>
 </div>;
});
