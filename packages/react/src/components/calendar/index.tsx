import { useControlledMode } from '../../use-controlled-mode.js';
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { addDays, addMonths, assertDateModeUnchanged, calendarMonthGrid, calendarSwitchOptions, listboxTarget, type CalendarSwitch, daysInMonth, formatIsoDate, parseIsoDate, weekday, type AccessibleName, type DateDraft, type CalendarSelection, type MonthNames, type ValueChangeDetails, type WeekdayNames } from '@unofficial-krds/contracts';
import { useKrdsEnvironment, type KrdsLocale } from '../../providers/index.js';
import { clone, configuration, dictionary, empty, equal, notify, pair, text, validate, type DateValue } from './model.js';
export type { DateRangeValue } from '@unofficial-krds/contracts';
export interface CalendarTranslations { previousMonth: string; nextMonth: string; yearSelect: string; monthSelect: string; yearLabel: string; monthOptionLabel: string; today: string; clear: string; cancel: string; confirm: string; selected: string; unavailable: string; adjacentMonth: string; dateLabel: string; visibleDayLabel: string; monthLabel: string; startLabel: string; endLabel: string; weekdayNames: WeekdayNames; weekdayShortNames: WeekdayNames; monthNames: MonthNames; }
const enMonths: MonthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function calendarTranslations(locale: KrdsLocale, overrides?: Partial<CalendarTranslations>): CalendarTranslations {
  const en = locale === 'en-US';
  const result = dictionary({ yearSelect: en ? 'Select year' : '연도 선택', monthSelect: en ? 'Select month' : '월 선택', yearLabel: en ? '{year}' : '{year}년', monthOptionLabel: en ? '{monthName}' : '{monthNumber}월', previousMonth: en ? 'Previous month' : '이전 달', nextMonth: en ? 'Next month' : '다음 달', today: en ? 'Today' : '오늘', clear: en ? 'Clear' : '지우기', cancel: en ? 'Cancel' : '취소', confirm: en ? 'Confirm' : '확인', selected: en ? 'Selected' : '선택됨', unavailable: en ? 'Unavailable' : '선택할 수 없음', adjacentMonth: en ? 'Outside displayed month' : '다른 달', dateLabel: en ? '{weekday}, {monthName} {day}, {year}' : '{year}년 {month}월 {day}일 {weekday}', visibleDayLabel: en ? '{day}' : '{day}일', monthLabel: en ? '{monthName} {year}' : '{year}년 {month}월', startLabel: en ? 'Start date' : '시작일', endLabel: en ? 'End date' : '종료일', weekdayNames: en ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'], weekdayShortNames: en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['일', '월', '화', '수', '목', '금', '토'], monthNames: en ? enMonths : ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'] }, overrides);
  for (const [names, length] of [[result.weekdayNames, 7], [result.weekdayShortNames, 7], [result.monthNames, 12]] as const) if (names.length !== length || names.some(name => !name.trim())) throw new TypeError('Calendar name arrays must be complete.');
  return result;
}
export type CalendarProps = CalendarSelection & AccessibleName<NonNullable<ReactNode>> & { label?: ReactNode; 'aria-label'?: string; 'aria-labelledby'?: string; min?: string; max?: string; referenceDate?: string; today?: string; disabled?: boolean; required?: boolean; locale?: KrdsLocale; translations?: Partial<CalendarTranslations>; id?: string; onConfirm?: (details: ValueChangeDetails<DateValue>) => void; onCancel?: () => void; /** Popup integration focuses a selected/first date after mount. */ autoFocus?: boolean; };
export function Calendar(props: CalendarProps) {
  const controlled = useControlledMode(props.value, props.defaultValue, 'Calendar');
  const environment = useKrdsEnvironment(); const locale = props.locale ?? environment.locale;
  const t = calendarTranslations(locale, props.translations); const { min, max, referenceDate } = configuration(props);
  const mountedMode = useRef(props.mode); assertDateModeUnchanged('Calendar', mountedMode.current, props.mode); const range = props.mode === 'range';
  const [local, setLocal] = useState<DateValue>(() => clone(validate(props.defaultValue ?? empty(range), range, min, max)));
  const committed = validate(controlled ? props.value! : local, range, min, max);
  const firstMonth = (value: DateValue) => { const date = pair(value)[0] ?? referenceDate; return (date.slice(0, 7) < min.slice(0, 7) ? min : date.slice(0, 7) > max.slice(0, 7) ? max : date).slice(0, 7) + '-01'; };
  const [draft, setDraft] = useState<DateDraft>(() => clone(committed)); const [month, setMonth] = useState(() => firstMonth(committed));
  const key = JSON.stringify(committed); const previous = useRef(key);
  const [opened, setOpened] = useState<CalendarSwitch | null>(null); const root = useRef<HTMLDivElement>(null); const pendingFocus = useRef<string | null>(null); const generatedId = useId(); const id = props.id ?? generatedId;
  useLayoutEffect(() => { if (previous.current !== key) { previous.current = key; setDraft(clone(committed)); setMonth(firstMonth(committed)); } });
  const available = (date: string | null): date is string => date !== null && date >= min && date <= max && !props.disabled;
  const focusDate = (date: string) => { pendingFocus.current = date; setMonth(date.slice(0, 7) + '-01'); const button = root.current?.querySelector<HTMLButtonElement>(`[data-date="${date}"]`); if (button && button.dataset.month === date.slice(0, 7)) { button.focus(); pendingFocus.current = null; } };
  useLayoutEffect(() => { if (pendingFocus.current) { root.current?.querySelector<HTMLButtonElement>(`[data-date="${pendingFocus.current}"]`)?.focus(); pendingFocus.current = null; } });
  useLayoutEffect(() => {
    if (!props.autoFocus) return;
    const selected = pair(committed)[0]; const date = selected && available(selected) ? selected : calendarMonthGrid(month).find(date => available(date) && date.slice(0, 7) === month.slice(0, 7));
    if (date) root.current?.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.focus();
    else root.current?.querySelector<HTMLButtonElement>('button:not(:disabled)')?.focus();
  }, []);
  useLayoutEffect(() => { if (opened) root.current?.querySelector<HTMLButtonElement>('[data-krds-part="option"][aria-selected="true"]')?.focus(); }, [opened]);
  useEffect(() => {
    if (!opened) return;
    const outside = (event: PointerEvent) => { if (!root.current?.querySelector('[data-krds-internal="drop-down"]:has([aria-expanded="true"])')?.contains(event.target as Node)) setOpened(null); };
    document.addEventListener('pointerdown', outside); return () => document.removeEventListener('pointerdown', outside);
  }, [opened]);
  const closeSwitch = (inside: Element) => { inside.closest('[data-krds-internal="drop-down"]')?.querySelector<HTMLButtonElement>('[data-krds-part="switch"]')?.focus(); setOpened(null); };
  function switchKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (!opened || event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeSwitch(event.currentTarget); return; }
    const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-krds-part="option"]:not(:disabled)'));
    const target = listboxTarget(event.key, options.indexOf(event.target as HTMLButtonElement), options.length);
    if (target !== null) { event.preventDefault(); options[target]!.focus(); }
  }
  const monthAllowed = (date: string | null) => date !== null && date.slice(0, 7) >= min.slice(0, 7) && date.slice(0, 7) <= max.slice(0, 7);
  const navigate = (delta: number) => { const target = addMonths(month, delta); if (target && monthAllowed(target)) setMonth(target); };
  const [start, end] = pair(draft); const selected = (date: string) => range ? !!(start && end && date >= start && date <= end) || date === start : date === start;
  const complete = !range || (start === null && end === null) || !!(start && end);
  const draftWithinBounds = [start, ...(range ? [end] : [])].every(date => date === null || (date >= min && date <= max));
  const canConfirm = !props.disabled && complete && draftWithinBounds && (!props.required || !!start);
  function keyboard(event: KeyboardEvent<HTMLButtonElement>, date: string) {
    if (event.nativeEvent.isComposing || event.keyCode === 229 || props.disabled) return;
    let target: string | null = null; let step = 1; let withinMonth = false; let limit: string | null = null;
    switch (event.key) {
      case 'ArrowLeft': target = addDays(date, -1); step = -1; break;
      case 'ArrowRight': target = addDays(date, 1); break;
      case 'ArrowUp': target = addDays(date, -7); step = -1; break;
      case 'ArrowDown': target = addDays(date, 7); break;
      case 'Home': target = addDays(date, -weekday(date)); limit = date; break;
      case 'End': target = addDays(date, 6 - weekday(date)); step = -1; limit = date; break;
      case 'PageUp': step = -1; target = addMonths(date, event.shiftKey ? -12 : -1); withinMonth = true; break;
      case 'PageDown': target = addMonths(date, event.shiftKey ? 12 : 1); withinMonth = true; break;
      default: return;
    }
    event.preventDefault(); const targetMonth = target?.slice(0, 7);
    while (target && !available(target)) { target = addDays(target, step); if (withinMonth && target?.slice(0, 7) !== targetMonth || limit && target && (step > 0 ? target > limit : target < limit)) return; if (target && (step > 0 ? target > max : target < min)) return; }
    if (target) focusDate(target);
  }
  const monthParts = parseIsoDate(month)!; const heading = text(t.monthLabel, { ...monthParts, monthName: t.monthNames[monthParts.month - 1] }); const grid = calendarMonthGrid(month);
  const switchLabel = (kind: CalendarSwitch, date: string) => { const parts = parseIsoDate(date)!; return text(kind === 'year' ? t.yearLabel : t.monthOptionLabel, { ...parts, monthNumber: date.slice(5, 7), monthName: t.monthNames[parts.month - 1] }); };
  const attrs = (part: string, state: string | false | undefined = '') => ({ 'data-krds-component': 'calendar', 'data-krds-part': part, 'data-krds-state': state || '' });
  return <div {...attrs('root')} ref={root} id={id} dir={environment.direction} lang={locale} role="group" aria-label={props['aria-label']} aria-labelledby={props['aria-labelledby'] ?? (props.label != null ? `${id}-label` : undefined)}>
    {props.label != null && <div id={`${id}-label`}>{props.label}</div>}
    <div {...attrs('header')}><button {...attrs('previous', (props.disabled || !monthAllowed(addMonths(month, -1))) && 'disabled')} type="button" aria-label={t.previousMonth} disabled={props.disabled || !monthAllowed(addMonths(month, -1))} onClick={() => navigate(-1)}>‹</button><div data-krds-component="calendar" data-krds-internal="switch-wrap">{(['year', 'month'] as const).map(kind => { const open = opened === kind && !props.disabled; const name = kind === 'year' ? t.yearSelect : t.monthSelect; return <div key={kind} data-krds-component="calendar" data-krds-internal="drop-down" onKeyDown={switchKeyboard} onBlur={event => { if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpened(null); }}>
      <button {...attrs('switch', open && 'open')} type="button" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-${kind}-select` : undefined} aria-label={name} disabled={props.disabled} onClick={() => setOpened(open ? null : kind)}>{switchLabel(kind, month)}</button>
      {open && <ul {...attrs('select')} id={`${id}-${kind}-select`} role="listbox" tabIndex={-1} aria-label={name}>{calendarSwitchOptions(kind, month, min, max).map(option => <li key={option.date} role="none"><button {...attrs('option', [option.selected && 'selected', option.disabled && 'disabled'].filter(Boolean).join(' '))} type="button" role="option" aria-selected={option.selected} tabIndex={-1} disabled={option.disabled} onClick={event => { closeSwitch(event.currentTarget); setMonth(option.date); }}>{switchLabel(kind, option.date)}</button></li>)}</ul>}
    </div>; })}</div><button {...attrs('next', (props.disabled || !monthAllowed(addMonths(month, 1))) && 'disabled')} type="button" aria-label={t.nextMonth} disabled={props.disabled || !monthAllowed(addMonths(month, 1))} onClick={() => navigate(1)}>›</button></div>
    <div data-krds-component="calendar" data-krds-internal="table-scroll" role="region" aria-labelledby={`${id}-heading`} tabIndex={0}><h2 {...attrs('heading')} id={`${id}-heading`} aria-live="polite" aria-atomic="true">{heading}</h2><table {...attrs('table')} aria-labelledby={`${id}-heading`}><thead><tr>{t.weekdayShortNames.map((name, index) => <th {...attrs('weekday')} key={index} scope="col" aria-label={t.weekdayNames[index]}>{name}</th>)}</tr></thead><tbody>{Array.from({ length: 6 }, (_, row) => <tr key={row}>{grid.slice(row * 7, row * 7 + 7).map((date, column) => {
      if (!date) return <td {...attrs('cell')} key={column} />;
      const parts = parseIsoDate(date)!; const outside = date.slice(0, 7) !== month.slice(0, 7); const chosen = selected(date); const unavailable = !available(date); const isToday = date === props.today;
      const values = { ...parts, weekday: t.weekdayNames[weekday(date)], monthName: t.monthNames[parts.month - 1] };
      const name = [text(t.dateLabel, values), isToday && t.today, chosen && t.selected, unavailable && t.unavailable, outside && t.adjacentMonth, range && date === start && t.startLabel, range && date === end && t.endLabel].filter(Boolean).join(', ');
      return <td {...attrs('cell')} key={date}><button {...attrs('day')} type="button" data-date={date} data-month={month.slice(0, 7)} disabled={unavailable} aria-label={name} aria-current={isToday ? 'date' : undefined} aria-pressed={chosen} data-krds-state={[isToday && 'today', chosen && 'selected', range && date === start && 'range-start', range && date === end && 'range-end', range && start && end && date > start && date < end && 'in-range', outside && 'outside-month', unavailable && 'disabled'].filter(Boolean).join(' ')} onKeyDown={event => keyboard(event, date)} onClick={() => { setDraft(range ? start && !end ? { start: date < start ? date : start, end: date < start ? start : date } : { start: date, end: null } : date); if (outside) setMonth(date.slice(0, 7) + '-01'); }}>{text(t.visibleDayLabel, parts as unknown as Record<string, number>)}</button></td>;
    })}</tr>)}</tbody></table></div>
    <div {...attrs('footer')}>
      {props.today && <button {...attrs('today', !available(props.today) && 'disabled')} type="button" disabled={!available(props.today)} onClick={() => focusDate(props.today!)}>{t.today}</button>}
      {!props.required && <button {...attrs('clear', props.disabled && 'disabled')} type="button" disabled={props.disabled} onClick={() => setDraft(empty(range))}>{t.clear}</button>}
      <button {...attrs('cancel', props.disabled && 'disabled')} type="button" disabled={props.disabled} onClick={() => { setDraft(clone(committed)); props.onCancel?.(); }}>{t.cancel}</button>
      <button {...attrs('confirm', !canConfirm && 'disabled')} type="button" disabled={!canConfirm} onClick={() => { if (!canConfirm) return; const next = validate(draft, range, min, max); if (!equal(next, committed)) { if (!controlled) setLocal(clone(next)); notify(props, next); } props.onConfirm?.({ value: clone(next) }); if (controlled) { setDraft(clone(committed)); setMonth(firstMonth(committed)); } }}>{t.confirm}</button>
    </div>
  </div>;
}
