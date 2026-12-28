import { html, type PropertyValues } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { addDays, addMonths, assertDateModeUnchanged, calendarMonthGrid, calendarSwitchOptions, listboxTarget, parseIsoDate, weekday, daysInMonth, formatIsoDate, isCommittableDate } from '@unofficial-krds/contracts';
import type { CalendarSwitch, DateDraft, DateRangeDraft, DateRangeValue } from '@unofficial-krds/contracts';
import { KrdsElement, ValueState } from '../base.js';
import { empty, equal, validateValue, translations, template, type DateValue, type CalendarTranslations } from './model.js';
export class Calendar extends KrdsElement {
    static override properties = { mode: { type: String }, value: { attribute: false }, defaultValue: { attribute: false }, min: { type: String }, max: { type: String }, disabled: { type: Boolean }, required: { type: Boolean }, referenceDate: { attribute: 'reference-date' }, today: { type: String }, translations: { attribute: false }, tentative: { state: true }, view: { state: true }, opened: { state: true } };
    declare mode: 'single' | 'range';
    declare value: DateValue | undefined;
    declare defaultValue: DateValue | undefined;
    declare min: string | undefined;
    declare max: string | undefined;
    declare disabled: boolean;
    declare required: boolean;
    declare referenceDate: string;
    declare today: string | undefined;
    declare translations: Partial<CalendarTranslations>;
    declare private tentative: DateDraft;
    declare private view: string;
    declare private opened: CalendarSwitch | null;
    private state = new ValueState<DateValue>();
    private previous: DateValue | undefined;
    private mountedMode?: 'single' | 'range';
    private get dateMode() { return this.mountedMode ?? this.mode; }
    constructor() { super(); this.mode = 'single'; this.disabled = false; this.required = false; this.referenceDate = '2000-01-01'; this.translations = {}; this.tentative = null; this.view = '2000-01-01'; this.opened = null; }
    get committedValue() { const value = this.state.read(this.value, this.defaultValue, () => empty(this.dateMode)); validateValue(value, this.dateMode, this.min, this.max); return value; }
    override willUpdate(_changed: PropertyValues) {
        this.mountedMode ??= this.mode;
        assertDateModeUnchanged('Calendar', this.mountedMode, this.mode);
        if (!parseIsoDate(this.referenceDate) || (this.today !== undefined && !parseIsoDate(this.today)))
            throw new RangeError('Invalid calendar reference date');
        const committed = this.committedValue;
        if (this.previous === undefined || !equal(committed, this.previous)) {
            this.previous = structuredClone(committed);
            this.tentative = structuredClone(committed);
            const start = typeof committed === 'string' ? committed : committed && 'start' in committed ? committed.start : null;
            this.view = start ?? this.referenceDate;
            if (this.min && this.view.slice(0, 7) < this.min.slice(0, 7))
                this.view = this.min;
            if (this.max && this.view.slice(0, 7) > this.max.slice(0, 7))
                this.view = this.max;
        }
    }
    private unavailable(date: string) { return this.disabled || !!(this.min && date < this.min) || !!(this.max && date > this.max); }
    private selected(date: string) { if (typeof this.tentative === 'string')
        return date === this.tentative; if (!this.tentative)
        return false; return !!this.tentative.start && date >= this.tentative.start && date <= (this.tentative.end ?? this.tentative.start); }
    private select(date: string) { if (this.unavailable(date))
        return; if (this.dateMode === 'single')
        this.tentative = date;
    else {
        const range = this.tentative as DateRangeDraft;
        if (!range.start || range.end)
            this.tentative = { start: date, end: null };
        else
            this.tentative = { start: range.start < date ? range.start : date, end: range.start < date ? date : range.start };
    } this.view = date; }
    private canConfirm() { try {
        validateValue(this.tentative, this.dateMode, this.min, this.max);
        if (this.required && (this.tentative === null || (typeof this.tentative === 'object' && !this.tentative.start)))
            return false;
        return !this.disabled;
    }
    catch {
        return false;
    } }
    private confirm() { const value = structuredClone(this.tentative); if (!this.canConfirm() || !isCommittableDate(value))
        return; if (!equal(value, this.committedValue)) {
        this.state.set(value);
        this.emit('value-change', { value });
    } this.emit('confirm', { value }); this.requestUpdate(); }
    private navigate(delta: number) { const target = addMonths(this.view, delta); if (!target)
        return; const p = parseIsoDate(target)!; const end = formatIsoDate({ ...p, day: daysInMonth(p.year, p.month) }), start = formatIsoDate({ ...p, day: 1 }); if ((this.min && end < this.min) || (this.max && start > this.max))
        return; this.view = target; }
    private canNavigate(delta: number) { const target = addMonths(this.view, delta); if (!target)
        return false; const p = parseIsoDate(target)!; return !this.disabled && !(this.min && formatIsoDate({ ...p, day: daysInMonth(p.year, p.month) }) < this.min) && !(this.max && formatIsoDate({ ...p, day: 1 }) > this.max); }
    private outside = (event: PointerEvent) => { const dropDown = this.renderRoot.querySelector('[data-krds-internal="drop-down"]:has([aria-expanded="true"])'); if (this.opened && (!dropDown || !event.composedPath().includes(dropDown)))
        this.opened = null; };
    override connectedCallback() { super.connectedCallback(); this.ownerDocument.addEventListener('pointerdown', this.outside); }
    override disconnectedCallback() { this.ownerDocument.removeEventListener('pointerdown', this.outside); super.disconnectedCallback(); }
    private closeSwitch(inside: Element) { inside.closest('[data-krds-internal="drop-down"]')?.querySelector<HTMLButtonElement>('[data-krds-part="switch"]')?.focus(); this.opened = null; }
    private async toggleSwitch(kind: CalendarSwitch) { this.opened = this.opened === kind ? null : kind; await this.updateComplete; this.renderRoot.querySelector<HTMLButtonElement>('[data-krds-part="option"][aria-selected="true"]')?.focus(); }
    private leaveSwitch(event: FocusEvent, kind: CalendarSwitch) { if (this.opened === kind && event.relatedTarget && !(event.currentTarget as Element).contains(event.relatedTarget as Node))
        this.opened = null; }
    private switchKey = (event: KeyboardEvent) => {
        if (!this.opened || event.isComposing || event.keyCode === 229)
            return;
        const box = event.currentTarget as HTMLElement;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            this.closeSwitch(box);
            return;
        }
        const options = Array.from(box.querySelectorAll<HTMLButtonElement>('[data-krds-part="option"]:not(:disabled)'));
        const target = listboxTarget(event.key, options.indexOf(event.target as HTMLButtonElement), options.length);
        if (target !== null) {
            event.preventDefault();
            options[target]!.focus();
        }
    };
    private renderSwitch(kind: CalendarSwitch, t: CalendarTranslations) {
        const open = this.opened === kind && !this.disabled, name = kind === 'year' ? t.yearSelect : t.monthSelect;
        const text = (date: string) => { const parts = parseIsoDate(date)!; return template(kind === 'year' ? t.yearLabel : t.monthOptionLabel, { year: parts.year, month: parts.month, monthNumber: date.slice(5, 7), monthName: t.monthNames[parts.month - 1]! }); };
        return html `<div data-krds-component="calendar" data-krds-internal="drop-down" @keydown=${this.switchKey} @focusout=${(event: FocusEvent) => this.leaveSwitch(event, kind)}><button data-krds-component="calendar" data-krds-part="switch" part="switch" data-krds-state=${open ? 'open' : ''} type="button" role="combobox" aria-haspopup="listbox" aria-expanded=${String(open)} aria-controls=${ifDefined(open ? `${kind}-select` : undefined)} aria-label=${name} ?disabled=${this.disabled} @click=${() => this.toggleSwitch(kind)}>${text(this.view)}</button>${open ? html `<ul data-krds-component="calendar" data-krds-part="select" part="select" data-krds-state="" id=${`${kind}-select`} role="listbox" tabindex="-1" aria-label=${name}>${calendarSwitchOptions(kind, this.view, this.min, this.max).map(option => html `<li role="none"><button data-krds-component="calendar" data-krds-part="option" part="option" data-krds-state=${[option.selected ? 'selected' : '', option.disabled ? 'disabled' : ''].filter(Boolean).join(' ')} type="button" role="option" tabindex="-1" aria-selected=${String(option.selected)} ?disabled=${option.disabled} @click=${(event: Event) => { this.closeSwitch(event.currentTarget as Element); this.view = option.date; }}>${text(option.date)}</button></li>`)}</ul>` : ''}</div>`;
    }
    async focusDate(date: string) { this.view = date; await this.updateComplete; this.renderRoot.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.focus(); }
    private key = (event: KeyboardEvent, date: string) => {
        if (event.defaultPrevented || event.isComposing || event.keyCode === 229)
            return;
        let target: string | null = null;
        let direction = 1;
        let limitMonth: string | undefined;
        if (event.key === 'ArrowLeft') {
            target = addDays(date, -1);
            direction = -1;
        }
        else if (event.key === 'ArrowRight')
            target = addDays(date, 1);
        else if (event.key === 'ArrowUp') {
            target = addDays(date, -7);
            direction = -1;
        }
        else if (event.key === 'ArrowDown')
            target = addDays(date, 7);
        else if (event.key === 'Home') {
            target = addDays(date, -weekday(date));
            direction = 1;
        }
        else if (event.key === 'End') {
            target = addDays(date, 6 - weekday(date));
            direction = -1;
        }
        else if (event.key === 'PageUp' || event.key === 'PageDown') {
            direction = event.key === 'PageUp' ? -1 : 1;
            target = addMonths(date, direction * (event.shiftKey ? 12 : 1));
            limitMonth = target?.slice(0, 7);
        }
        else
            return;
        event.preventDefault();
        while (target && this.unavailable(target)) {
            const next = addDays(target, direction);
            if (!next || limitMonth && next.slice(0, 7) !== limitMonth || ['Home', 'End'].includes(event.key) && Math.abs(weekday(next) - weekday(date)) > 6) {
                target = null;
                break;
            }
            if (this.min && next < this.min || this.max && next > this.max) {
                target = null;
                break;
            }
            target = next;
        }
        if (target)
            void this.focusDate(target);
    };
    override updated() { this.applyExplicitNaming(this.renderRoot.querySelector('[data-krds-part="root"]')!); }
    override render() {
        if (!this.label && !this.explicitName) throw new TypeError('Calendar requires a visible label or explicit accessible name');
        const t = translations(this.locale, this.translations), p = parseIsoDate(this.view)!;
        const parts = { year: p.year, month: p.month, monthName: t.monthNames[p.month - 1] };
        const heading = template(t.monthLabel, parts);
        const grid = calendarMonthGrid(this.view);
        const range = typeof this.tentative === 'object' ? this.tentative : null;
        return html `<div data-krds-component="calendar" data-krds-part="root" part="root" data-krds-state="" role="group" aria-label=${ifDefined(this.explicitName)} aria-labelledby=${ifDefined(!this.explicitName && this.label ? 'label' : undefined)}>${this.label ? html `<div id="label">${this.label}</div>` : ''}<div data-krds-component="calendar" data-krds-part="header" part="header" data-krds-state=""><button data-krds-component="calendar" data-krds-part="previous" part="previous" data-krds-state=${!this.canNavigate(-1) ? 'disabled' : ''} type="button" aria-label=${t.previousMonth} ?disabled=${!this.canNavigate(-1)} @click=${() => this.navigate(-1)}>‹</button><div data-krds-component="calendar" data-krds-internal="switch-wrap">${this.renderSwitch('year', t)}${this.renderSwitch('month', t)}</div><button data-krds-component="calendar" data-krds-part="next" part="next" data-krds-state=${!this.canNavigate(1) ? 'disabled' : ''} type="button" aria-label=${t.nextMonth} ?disabled=${!this.canNavigate(1)} @click=${() => this.navigate(1)}>›</button></div>
  <div data-krds-component="calendar" data-krds-internal="table-scroll" role="region" aria-labelledby="heading" tabindex="0"><h2 data-krds-component="calendar" data-krds-part="heading" part="heading" data-krds-state="" id="heading" aria-live="polite" aria-atomic="true">${heading}</h2><table data-krds-component="calendar" data-krds-part="table" part="table" data-krds-state="" aria-labelledby="heading"><thead><tr>${t.weekdayNames.map(name => html `<th data-krds-component="calendar" data-krds-part="weekday" part="weekday" data-krds-state="" scope="col" aria-label=${name}>${this.locale === 'ko-KR' ? name.slice(0, 1) : name.slice(0, 3)}</th>`)}</tr></thead><tbody>${Array.from({ length: 6 }, (_, row) => html `<tr>${grid.slice(row * 7, row * 7 + 7).map(date => {
            if (!date)
                return html `<td data-krds-component="calendar" data-krds-part="cell" part="cell" data-krds-state=""></td>`;
            const day = parseIsoDate(date)!;
            const outside = date.slice(0, 7) !== this.view.slice(0, 7);
            const selected = this.selected(date);
            const disabled = this.unavailable(date);
            const start = range?.start === date, end = range?.end === date;
            const state = [this.today === date ? 'today' : '', selected ? 'selected' : '', start ? 'range-start' : '', end ? 'range-end' : '', selected && range && !start && !end ? 'in-range' : '', outside ? 'outside-month' : '', disabled ? 'disabled' : ''].filter(Boolean).join(' ');
            const base = template(t.dateLabel, { year: day.year, month: day.month, day: day.day, weekday: t.weekdayNames[weekday(date)], monthName: t.monthNames[day.month - 1] });
            const name = [base, this.today === date ? t.today : '', selected ? t.selected : '', disabled ? t.unavailable : '', outside ? t.adjacentMonth : '', start ? t.startLabel : '', end ? t.endLabel : ''].filter(Boolean).join(', ');
            return html `<td data-krds-component="calendar" data-krds-part="cell" part="cell" data-krds-state=""><button data-krds-component="calendar" data-krds-part="day" part="day" data-krds-state=${state} type="button" data-date=${date} ?disabled=${disabled} aria-label=${name} aria-pressed=${String(selected)} aria-current=${ifDefined(this.today === date ? 'date' : undefined)} @click=${() => this.select(date)} @keydown=${(event: KeyboardEvent) => this.key(event, date)}>${template(t.visibleDayLabel, { year: day.year, month: day.month, day: day.day })}</button></td>`;
        })}</tr>`)}</tbody></table></div><div data-krds-component="calendar" data-krds-part="footer" part="footer" data-krds-state="">
   ${this.today ? html `<button data-krds-component="calendar" data-krds-part="today" part="today" data-krds-state=${this.unavailable(this.today) ? 'disabled' : ''} type="button" ?disabled=${this.unavailable(this.today)} @click=${() => this.focusDate(this.today!)}>${t.today}</button>` : ''}
   ${!this.required ? html `<button data-krds-component="calendar" data-krds-part="clear" part="clear" data-krds-state=${this.disabled ? 'disabled' : ''} type="button" ?disabled=${this.disabled} @click=${() => { this.tentative = empty(this.dateMode); }}>${t.clear}</button>` : ''}
   <button data-krds-component="calendar" data-krds-part="cancel" part="cancel" data-krds-state=${this.disabled ? 'disabled' : ''} type="button" ?disabled=${this.disabled} @click=${() => { this.tentative = structuredClone(this.committedValue); this.emit('cancel', {}); }}>${t.cancel}</button><button data-krds-component="calendar" data-krds-part="confirm" part="confirm" data-krds-state=${!this.canConfirm() ? 'disabled' : ''} type="button" ?disabled=${!this.canConfirm()} @click=${() => this.confirm()}>${t.confirm}</button></div></div>`;
    }
}
