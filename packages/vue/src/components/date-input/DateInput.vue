<script setup lang="ts">
import { controlContract, oneOf } from '../control';
import { computed, nextTick, onMounted, onUnmounted, ref, useId, useSlots, watch } from 'vue';
import { assertDateModeUnchanged, parseIsoDate } from '@unofficial-krds/contracts';
import Modal from '../modal/Modal.vue';
import Calendar from '../calendar/Calendar.vue';
import { useKrds } from '../context';
import { bounds, copy, dateWords, dictionary, empty, ends, equal, interpolate, validate } from '../date-model';
import type { DateInputTranslations, CalendarTranslations, DateRangeValue, DateSelectionProps, DateValue } from '../types';
const p = withDefaults(defineProps<DateSelectionProps & (
    | { withCalendar?: true; calendarTranslations?: Partial<CalendarTranslations>; referenceDate?: string; today?: string; }
    | { withCalendar: false; calendarTranslations?: never; referenceDate?: never; today?: never; }
) & {
    id?: string;
    name?: string;
    form?: string;
    autocomplete?: string;
    label?: string;
    hint?: string;
    error?: string;
    invalid?: boolean;
    required?: boolean;
    disabled?: boolean;
    min?: string;
    max?: string;
    locale?: 'ko-KR' | 'en-US';
    translations?: Partial<DateInputTranslations>;
}>(), { mode: 'single', required: false, disabled: false, withCalendar: true, referenceDate: '2000-01-01' });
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
}>();
const context = useKrds();
const slots = useSlots();
if (!p.label && !slots.label) throw new TypeError('DateInput needs a task-specific label.');
const canonicalInputs = ref<HTMLInputElement[]>([]);
const id = p.id ?? useId();
oneOf(p.mode, ['single','range'], 'date mode');
const mountedMode = p.mode;
const range = mountedMode === 'range';
const limits = computed(() => bounds(p));
const words = computed(() => dictionary(dateWords((p.locale ?? context.locale.value) === 'en-US'), p.translations));
const baseline = copy(p.defaultValue ?? empty(range));
const local = ref<DateValue>(copy(baseline));
const committed = computed(() => validate(!controlled ? local.value : p.modelValue !== undefined ? p.modelValue : p.value!, range, limits.value.min, limits.value.max));
const selection = computed(() => range ? { mode: 'range' as const, value: committed.value as DateRangeValue } : { mode: 'single' as const, value: committed.value as string | null });
const raw = ref<[
    string,
    string
]>(['', '']);
const error = ref('');
type ErrorField = 0 | 1 | 'every';
type Parsed = { value: DateValue; error: ''; field: 'every' } | { value?: undefined; error: string; field: ErrorField };
const errorField = ref<ErrorField>('every');
const composing = ref(false);
const popup = ref(false);
const root = ref<HTMLElement>();
const fields = ref<HTMLInputElement[]>([]);
const calendar = ref<InstanceType<typeof Calendar>>();
function display() { const [a, b] = ends(committed.value); raw.value = [a ?? '', b ?? '']; error.value = ''; errorField.value = 'every'; validity(); }
watch(committed, display, { deep: true, immediate: true });
watch(() => p.mode, mode => assertDateModeUnchanged('DateInput', mountedMode, mode));
watch(() => p.disabled, disabled => { if (disabled)
    popup.value = false; });
function parsed(): Parsed {
  const [start, end] = raw.value;
  const wordsForDate = words.value;
  if (!start && (!range || !end)) {
    return p.required ? { error: wordsForDate.requiredError, field: 0 } : { value: empty(range), error: '', field: 'every' };
  }
  if (start && !parseIsoDate(start)) return { error: wordsForDate.formatError, field: 0 };
  if (range && end && !parseIsoDate(end)) return { error: wordsForDate.formatError, field: 1 };
  if (range && (!start || !end)) return { error: wordsForDate.incompleteRangeError, field: start ? 1 : 0 };
  if (range && start > end) return { error: wordsForDate.orderError, field: 'every' };
  for (const field of range ? [0, 1] as const : [0] as const) {
    const date = raw.value[field];
    if (date < limits.value.min) return { error: interpolate(wordsForDate.minError, { min: limits.value.min }), field };
    if (date > limits.value.max) return { error: interpolate(wordsForDate.maxError, { max: limits.value.max }), field };
  }
  return { value: range ? { start, end } : start, error: '', field: 'every' };
}
function validity() {
  if (composing.value) return;
  const result = parsed();
  fields.value.forEach((field, index) => field?.setCustomValidity(result.field === 'every' || result.field === index ? result.error : ''));
}
function syncCanonical(value: DateValue) {
  const [start, end] = ends(value);
  if (canonicalInputs.value[0]) canonicalInputs.value[0].value = start ?? '';
  if (canonicalInputs.value[1]) canonicalInputs.value[1].value = end ?? '';
}
function change(index: number, e: Event) { raw.value[index] = (e.target as HTMLInputElement).value; validity(); }
function notify(value: DateValue) { if (equal(value, committed.value))
    return; if (!controlled)
    local.value = copy(value); emit('update:modelValue', copy(value)); emit('valueChange', { value: copy(value) }); }
async function commit() { if (p.disabled || composing.value)
    return false; const result = parsed(); error.value = result.error; errorField.value = result.field; if (result.value === undefined) {
    validity();
    return false;
} const next = result.value; notify(next); await nextTick(); const accepted = equal(next, committed.value); display(); return accepted; }
function key(e: KeyboardEvent) { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229 && !composing.value) {
    e.preventDefault();
    void commit();
} }
function blur() { queueMicrotask(() => { const active = context.document()?.activeElement; if (!composing.value && !root.value?.contains(active ?? null) && !popup.value)
    void commit(); }); }
function compositionEnd(index: number, e: CompositionEvent) { raw.value[index] = (e.target as HTMLInputElement).value; composing.value = false; }
async function open() { if (p.disabled || composing.value)
    return; popup.value = true; await nextTick(); await calendar.value?.focusInitial(); }
function confirmed(detail: {
    value: DateValue;
}) { notify(detail.value); popup.value = false; void nextTick(display); }
const pendingResets = new Set<ReturnType<typeof setTimeout>>();
function reset(event: Event) {
  if (event.target !== fields.value[0]?.form) return;
  const timer = setTimeout(() => {
    pendingResets.delete(timer);
    if (event.defaultPrevented || event.target !== fields.value[0]?.form) return;
    if (!controlled) local.value = copy(baseline);
    popup.value = false;
    display();
  }, 0);
  pendingResets.add(timer);
}
function submit(event: Event) {
  if (event.target !== fields.value[0]?.form || p.disabled) return;
  const result = parsed();
  if (result.error || result.value === undefined) {
    event.preventDefault();
    error.value = result.error;
    errorField.value = result.field;
    validity();
    fields.value[result.field === 'every' ? 0 : result.field]?.reportValidity();
    return;
  }
  if (!equal(result.value, committed.value)) {
    notify(result.value);
    if (!controlled) syncCanonical(result.value);
    if (controlled) {
      event.preventDefault();
      void nextTick(display);
    }
  }
}
function beforeInvalid() { if (!composing.value) {
    const result = parsed();
    error.value = result.error;
    errorField.value = result.field;
} }
let ownerDocument: Document | null = null;
onMounted(() => {
  display();
  ownerDocument = fields.value[0]?.ownerDocument ?? null;
  ownerDocument?.addEventListener('reset', reset, true);
  ownerDocument?.addEventListener('submit', submit, true);
});
onUnmounted(() => {
  ownerDocument?.removeEventListener('reset', reset, true);
  ownerDocument?.removeEventListener('submit', submit, true);
  for (const timer of pendingResets) clearTimeout(timer);
  pendingResets.clear();
});
const bad = computed(() => !!error.value || !!p.error || !!slots.error || !!p.invalid);
const described = computed(() => `${id}-hint${bad.value ? ` ${id}-error` : ''}`);
function fieldBad(index: number) { return !!p.invalid || !!p.error || !!slots.error || !!error.value && (errorField.value === 'every' || errorField.value === index); }
const canonical = computed(() => ends(committed.value));
</script>
<template>
<component :is="range?'fieldset':'div'" ref="root" data-krds-component="date-input" data-krds-part="root" :dir="context.direction.value" :data-krds-state="[disabled?'disabled':'',bad?'invalid':''].filter(Boolean).join(' ')" @focusout="blur">
<legend v-if="range" :id="`${id}-label`" data-krds-component="date-input" data-krds-part="label" data-krds-state="">
<slot name="label">{{label}}</slot>
</legend>
<label v-else :for="`${id}-input`" data-krds-component="date-input" data-krds-part="label" data-krds-state="">
<slot name="label">{{label}}</slot>
</label>
<template v-for="index in range?[0,1]:[0]" :key="index">
<label v-if="range" :for="`${id}-${index}`" data-krds-component="date-input" data-krds-part="label" data-krds-state="">{{index===0?words.startLabel:words.endLabel}}</label>
<input :id="range?`${id}-${index}`:`${id}-input`" :ref="(el)=>{if(el)fields[index]=el as HTMLInputElement}" type="text" inputmode="numeric" :data-krds-state="[disabled?'disabled':'',fieldBad(index)?'invalid':''].filter(Boolean).join(' ')" data-krds-component="date-input" :data-krds-part="range?(index===0?'start-input':'end-input'):'control'" :value="raw[index]" :form="p.form" :autocomplete="autocomplete" :required="required" :disabled="disabled" placeholder="YYYY-MM-DD" :aria-describedby="described" :aria-invalid="fieldBad(index)?'true':undefined" @input="change(index,$event)" @keydown="key" @compositionstart="composing=true" @compositionend="compositionEnd(index,$event)" @invalid="beforeInvalid" />
</template>
<button v-if="withCalendar" :id="`${id}-trigger`" type="button" data-krds-component="date-input" data-krds-part="trigger" :data-krds-state="popup?'open':'closed'" :disabled="disabled" aria-haspopup="dialog" :aria-expanded="popup" :aria-controls="`${id}-popup`" :aria-label="range?undefined:words.openCalendar" :aria-labelledby="range?`${id}-label ${id}-trigger-label`:undefined" @click="open"><span :id="`${id}-trigger-label`">{{words.openCalendar}}</span></button>
<span :id="`${id}-hint`" data-krds-component="date-input" data-krds-part="hint" data-krds-state="">
<slot name="hint">{{hint??words.formatHint}}</slot>
</span>
<span :id="`${id}-error`" role="status" aria-live="polite" aria-atomic="true" data-krds-component="date-input" data-krds-part="error" data-krds-state="">
<slot name="error">{{error||p.error}}</slot>
</span>
<template v-if="name">
<input :ref="(el)=>{if(el)canonicalInputs[0]=el as HTMLInputElement}" type="hidden" :name="range?`${name}.start`:name" :value="canonical[0]??''" :form="p.form" :disabled="disabled" />
<input v-if="range" :ref="(el)=>{if(el)canonicalInputs[1]=el as HTMLInputElement}" type="hidden" :name="`${name}.end`" :value="canonical[1]??''" :form="p.form" :disabled="disabled" />
</template>
<Modal :id="`${id}-popup`" :open="popup" :title="words.calendarTitle" :return-focus-id="`${id}-trigger`" @open-change="popup=$event.open">
<Calendar ref="calendar" v-bind="selection" :required="required" :disabled="disabled" :min="min" :max="max" :locale="locale" :translations="calendarTranslations" :reference-date="referenceDate" :today="today" @confirm="confirmed" @cancel="popup=false" />
</Modal>
</component>
</template>
