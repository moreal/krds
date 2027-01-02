<script setup lang="ts">
import { controlContract, oneOf } from '../control';
import { addDays, addMonths, assertDateModeUnchanged, calendarMonthGrid, calendarSwitchOptions, listboxTarget, type CalendarSwitch, daysInMonth, isCommittableDate, parseIsoDate, weekday, type DateDraft } from '@unofficial-krds/contracts';
import { computed, nextTick, onMounted, onUnmounted, ref, useId, watch } from 'vue';
import { useKrds } from '../context';
import { bounds, calendarWords, copy, dictionary, empty, ends, equal, interpolate, validate } from '../date-model';
import type { CalendarTranslations, CalendarSelectionProps, DateValue } from '../types';
const p = withDefaults(defineProps<CalendarSelectionProps & {
    min?: string;
    max?: string;
    disabled?: boolean;
    required?: boolean;
    locale?: 'ko-KR' | 'en-US';
    translations?: Partial<CalendarTranslations>;
    referenceDate?: string;
    today?: string;
    label?: string;
    id?: string;
}>(), { mode: 'single', disabled: false, required: false, referenceDate: '2000-01-01' });
const controlled = controlContract(() => ({ value: p.value, modelValue: p.modelValue, defaultValue: p.defaultValue }));
const emit = defineEmits<{
    'update:modelValue': [
        value: DateValue
    ];
    valueChange: [
        detail: {
            value: DateValue;
        }
    ];
    confirm: [
        detail: {
            value: DateValue;
        }
    ];
    cancel: [
    ];
}>();
const context = useKrds();
const id = p.id ?? useId();
oneOf(p.mode, ['single','range'], 'date mode');
const mountedMode = p.mode;
const range = mountedMode === 'range';
const limits = computed(() => bounds(p));
const words = computed(() => { const w = dictionary(calendarWords((p.locale ?? context.locale.value) === 'en-US'), p.translations); if (w.weekdays.length !== 7 || w.weekdayLabels.length !== 7 || w.months.length !== 12)
    throw new TypeError('Complete weekday and month arrays required'); return w; });
const local = ref<DateValue>(copy(p.defaultValue ?? empty(range)));
const committed = computed(() => validate(!controlled ? local.value : p.modelValue !== undefined ? p.modelValue : p.value!, range, limits.value.min, limits.value.max));
const tentative = ref<DateDraft>(copy(committed.value));
function startMonth(v: DateValue) { const d = ends(v)[0] ?? p.referenceDate; return (d < limits.value.min ? limits.value.min : d > limits.value.max ? limits.value.max : d).slice(0, 7) + '-01'; }
const month = ref(startMonth(committed.value));
const root = ref<HTMLElement>();
watch(() => p.mode, mode => assertDateModeUnchanged('Calendar', mountedMode, mode));
watch(committed, v => { tentative.value = copy(v); month.value = startMonth(v); }, { deep: true });
const grid = computed(() => calendarMonthGrid(month.value));
const rows = computed(() => Array.from({ length: 6 }, (_, i) => grid.value.slice(i * 7, i * 7 + 7)));
const unavailable = (d: string) => p.disabled || d < limits.value.min || d > limits.value.max;
const selected = (d: string) => { const [a, b] = ends(tentative.value); return range ? !!a && d >= a && d <= (b ?? a) : a === d; };
function state(d: string) { const [a, b] = ends(tentative.value); return [d === p.today ? 'today' : '', selected(d) ? 'selected' : '', range && d === a ? 'range-start' : '', range && d === b ? 'range-end' : '', range && a && b && d > a && d < b ? 'in-range' : '', d.slice(0, 7) !== month.value.slice(0, 7) ? 'outside-month' : '', unavailable(d) ? 'disabled' : ''].filter(Boolean).join(' '); }
function fields(d: string) { const part = parseIsoDate(d)!; return { ...part, monthNumber: d.slice(5, 7), weekday: words.value.weekdays[weekday(d)]!, monthName: words.value.months[part.month - 1]! }; }
const opened = ref<CalendarSwitch | null>(null);
const switches = computed(() => (['year', 'month'] as const).map(kind => ({ kind, open: opened.value === kind && !p.disabled, name: kind === 'year' ? words.value.yearSelect : words.value.monthSelect, options: opened.value === kind ? calendarSwitchOptions(kind, month.value, limits.value.min, limits.value.max) : [] })));
function switchLabel(kind: CalendarSwitch, d: string) { return interpolate(kind === 'year' ? words.value.yearLabel : words.value.monthOptionLabel, fields(d)); }
function closeSwitch(inside: Element) { inside.closest('[data-krds-internal="drop-down"]')?.querySelector<HTMLElement>('[data-krds-part="switch"]')?.focus(); opened.value = null; }
async function toggleSwitch(kind: CalendarSwitch) { opened.value = opened.value === kind ? null : kind; await nextTick(); root.value?.querySelector<HTMLElement>('[data-krds-part="option"][aria-selected="true"]')?.focus(); }
function chooseMonth(e: Event, d: string) { closeSwitch(e.currentTarget as Element); month.value = d; }
function switchKey(e: KeyboardEvent) {
    if (!opened.value || e.isComposing || e.keyCode === 229)
        return;
    const box = e.currentTarget as HTMLElement;
    if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeSwitch(box);
        return;
    }
    const options = Array.from(box.querySelectorAll<HTMLButtonElement>('[data-krds-part="option"]:not(:disabled)'));
    const target = listboxTarget(e.key, options.indexOf(e.target as HTMLButtonElement), options.length);
    if (target !== null) {
        e.preventDefault();
        options[target]!.focus();
    }
}
function leaveSwitch(e: FocusEvent, kind: CalendarSwitch) { if (opened.value === kind && e.relatedTarget && !(e.currentTarget as Element).contains(e.relatedTarget as Node))
    opened.value = null; }
function outside(e: PointerEvent) { if (opened.value && !root.value?.querySelector('[data-krds-internal="drop-down"]:has([aria-expanded="true"])')?.contains(e.target as Node))
    opened.value = null; }
onMounted(() => document.addEventListener('pointerdown', outside));
onUnmounted(() => document.removeEventListener('pointerdown', outside));
const heading = computed(() => interpolate(words.value.monthLabel, fields(month.value)));
function name(d: string) { const [a, b] = ends(tentative.value); return [interpolate(words.value.dateLabel, fields(d)), d === p.today ? words.value.today : '', selected(d) ? words.value.selected : '', unavailable(d) ? words.value.unavailable : '', d.slice(0, 7) !== month.value.slice(0, 7) ? words.value.adjacentMonth : '', range && d === a ? words.value.startLabel : '', range && d === b ? words.value.endLabel : ''].filter(Boolean).join(', '); }
function choose(d: string) { if (unavailable(d))
    return; const [a, b] = ends(tentative.value); tentative.value = range ? (!a || b ? { start: d, end: null } : { start: d < a ? d : a, end: d < a ? a : d }) : d; month.value = d.slice(0, 7) + '-01'; }
const complete = computed(() => { const [a, b] = ends(tentative.value); return !p.disabled && (!range || !!a === !!b) && (!p.required || !!a) && (!a || !unavailable(a)) && (!b || !unavailable(b)); });
function confirm() { const next = copy(tentative.value); if (!complete.value || !isCommittableDate(next))
    return; if (!equal(next, committed.value)) {
    if (!controlled)
        local.value = copy(next);
    emit('update:modelValue', copy(next));
    emit('valueChange', { value: copy(next) });
} emit('confirm', { value: copy(next) }); void nextTick(() => { tentative.value = copy(committed.value); }); }
function cancel() { if (p.disabled)
    return; tentative.value = copy(committed.value); emit('cancel'); }
function canMonth(delta: number) { const target = addMonths(month.value, delta); if (!target)
    return false; const part = parseIsoDate(target)!; const last = target.slice(0, 8) + String(daysInMonth(part.year, part.month)).padStart(2, '0'); return last >= limits.value.min && target <= limits.value.max; }
function moveMonth(delta: number) { if (!p.disabled && canMonth(delta))
    month.value = addMonths(month.value, delta)!; }
async function focusDate(d: string) { month.value = d.slice(0, 7) + '-01'; await nextTick(); root.value?.querySelector<HTMLElement>(`[data-date="${d}"]`)?.focus(); }
function key(e: KeyboardEvent, d: string) { if (e.defaultPrevented || e.isComposing || e.keyCode === 229 || p.disabled)
    return; let target: string | null = null; let direction = 1; let withinMonth = false; let weekEnd: string | null = null; const delta: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }; if (e.key in delta) {
    direction = Math.sign(delta[e.key]!);
    target = addDays(d, delta[e.key]!);
}
else if (e.key === 'Home' || e.key === 'End') {
    direction = e.key === 'Home' ? 1 : -1;
    target = addDays(d, e.key === 'Home' ? -weekday(d) : 6 - weekday(d));
    weekEnd = d;
}
else if (e.key === 'PageUp' || e.key === 'PageDown') {
    direction = e.key === 'PageUp' ? -1 : 1;
    target = addMonths(d, direction * (e.shiftKey ? 12 : 1));
    withinMonth = true;
}
else
    return; e.preventDefault(); const monthKey = target?.slice(0, 7); while (target && unavailable(target)) {
    if (target < limits.value.min && direction < 0 || target > limits.value.max && direction > 0)
        return;
    target = addDays(target, direction);
    if (withinMonth && target?.slice(0, 7) !== monthKey)
        return;
    if (weekEnd && target && (direction > 0 ? target > weekEnd : target < weekEnd))
        return;
} if (target)
    void focusDate(target); }
function today() { if (p.today && !unavailable(p.today))
    void focusDate(p.today); }
defineExpose({ focusInitial: async () => { await nextTick(); const selected = root.value?.querySelector<HTMLElement>('button[data-date][aria-pressed="true"]:not(:disabled)'); const first = root.value?.querySelector<HTMLElement>('button[data-date]:not([data-krds-state*="outside-month"]):not(:disabled)'); (selected ?? first ?? root.value?.querySelector<HTMLElement>('button:not(:disabled)'))?.focus(); } });
</script>
<template>
<div :id="id" ref="root" role="group" data-krds-component="calendar" data-krds-part="root" data-krds-state="" :aria-labelledby="label?`${id}-label`:undefined" :dir="context.direction.value">
<div v-if="label" :id="`${id}-label`">{{label}}</div>
<div data-krds-component="calendar" data-krds-part="header" data-krds-state="">
<button type="button" data-krds-component="calendar" data-krds-part="previous" :data-krds-state="disabled||!canMonth(-1)?'disabled':''" :disabled="disabled||!canMonth(-1)" :aria-label="words.previousMonth" @click="moveMonth(-1)">‹</button>
<div data-krds-component="calendar" data-krds-internal="switch-wrap">
<div v-for="item in switches" :key="item.kind" data-krds-component="calendar" data-krds-internal="drop-down" @keydown="switchKey" @focusout="leaveSwitch($event,item.kind)">
<button type="button" role="combobox" data-krds-component="calendar" data-krds-part="switch" :data-krds-state="item.open?'open':''" aria-haspopup="listbox" :aria-expanded="item.open" :aria-controls="item.open?`${id}-${item.kind}-select`:undefined" :aria-label="item.name" :disabled="disabled" @click="toggleSwitch(item.kind)">{{switchLabel(item.kind,month)}}</button>
<ul v-if="item.open" :id="`${id}-${item.kind}-select`" role="listbox" tabindex="-1" :aria-label="item.name" data-krds-component="calendar" data-krds-part="select" data-krds-state="">
<li v-for="option in item.options" :key="option.date" role="none"><button type="button" role="option" tabindex="-1" data-krds-component="calendar" data-krds-part="option" :data-krds-state="[option.selected?'selected':'',option.disabled?'disabled':''].filter(Boolean).join(' ')" :aria-selected="option.selected" :disabled="option.disabled" @click="chooseMonth($event,option.date)">{{switchLabel(item.kind,option.date)}}</button></li>
</ul>
</div>
</div>
<button type="button" data-krds-component="calendar" data-krds-part="next" :data-krds-state="disabled||!canMonth(1)?'disabled':''" :disabled="disabled||!canMonth(1)" :aria-label="words.nextMonth" @click="moveMonth(1)">›</button>
</div>
<div data-krds-component="calendar" data-krds-internal="table-scroll" role="region" :aria-labelledby="`${id}-heading`" tabindex="0">
<h2 :id="`${id}-heading`" data-krds-component="calendar" data-krds-part="heading" data-krds-state="" aria-live="polite" aria-atomic="true">{{heading}}</h2>
<table data-krds-component="calendar" data-krds-part="table" data-krds-state="" :aria-labelledby="`${id}-heading`">
<thead>
<tr>
<th v-for="(day,index) in words.weekdayLabels" :key="index" scope="col" data-krds-component="calendar" data-krds-part="weekday" data-krds-state="" :aria-label="words.weekdays[index]">{{day}}</th>
</tr>
</thead>
<tbody>
<tr v-for="(week,index) in rows" :key="index">
<td v-for="(day,column) in week" :key="column" data-krds-component="calendar" data-krds-part="cell" data-krds-state="">
<button v-if="day" type="button" data-krds-component="calendar" data-krds-part="day" :data-date="day" :data-krds-state="state(day)" :disabled="unavailable(day)" :aria-label="name(day)" :aria-current="day===p.today?'date':undefined" :aria-pressed="selected(day)" @click="choose(day)" @keydown="key($event,day)">{{interpolate(words.visibleDayLabel,fields(day))}}</button>
</td>
</tr>
</tbody>
</table>
</div>
<div data-krds-component="calendar" data-krds-part="footer" data-krds-state="">
<button v-if="p.today" type="button" data-krds-component="calendar" data-krds-part="today" :data-krds-state="unavailable(p.today)?'disabled':''" :disabled="unavailable(p.today)" @click="today">{{words.today}}</button>
<button v-if="!required" type="button" data-krds-component="calendar" data-krds-part="clear" :data-krds-state="disabled?'disabled':''" :disabled="disabled" @click="tentative=empty(range)">{{words.clear}}</button>
<button type="button" data-krds-component="calendar" data-krds-part="cancel" :data-krds-state="disabled?'disabled':''" :disabled="disabled" @click="cancel">{{words.cancel}}</button>
<button type="button" data-krds-component="calendar" data-krds-part="confirm" :data-krds-state="!complete?'disabled':''" :disabled="!complete" @click="confirm">{{words.confirm}}</button>
</div>
</div>
</template>
