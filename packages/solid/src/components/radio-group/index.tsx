import { For, createUniqueId, onSettled } from 'solid-js';
import type { RadioGroupContract } from '@unofficial-krds/contracts';
import { owned, keyedItems, stateValue, resetField, ignoredKey, validateConfiguration } from '../../internal/catalog';
export type RadioGroupProps = RadioGroupContract;
export function RadioGroup(props: RadioGroupProps) { const stableOptions = keyedItems(() => props.options, 'value'); const uid = createUniqueId(); const value = stateValue(() => props.value, () => props.defaultValue, () => null, v => props.onValueChange?.({ value: v })); let root!: HTMLFieldSetElement; let entryDirection: 'forward'|'backward'|undefined; onSettled(()=>{const keydown=(event:KeyboardEvent)=>{entryDirection=event.key==='Tab'&&!root.contains(event.target as Node)?(event.shiftKey?'backward':'forward'):undefined;};const keyup=()=>{entryDirection=undefined;};document.addEventListener('keydown',keydown,true);document.addEventListener('keyup',keyup,true);return ()=>{document.removeEventListener('keydown',keydown,true);document.removeEventListener('keyup',keyup,true);};}); const show = (selected: string | null) => root?.querySelectorAll<HTMLInputElement>('input').forEach(input => input.checked = input.value === selected); const sync = () => show(value.read()); const validate = () => { const values = props.options.map(option => option.value); const ids=props.options.map((option,index)=>option.id??`${uid}-${index}`); if(ids.some(id=>!id.trim())||new Set(ids).size!==ids.length)throw new TypeError('Explicit Radio IDs must be nonempty and unique'); if (new Set(values).size !== values.length || value.read() !== null && !values.includes(value.read()!))
    throw new TypeError('Radio values must be unique and committed choice must exist'); return { options: props.options, value: value.read() }; };
  // Configuration errors throw from render(); the effect keeps checking later changes and re-syncs native checked state.
  validateConfiguration(() => { validate(); return value.read(); }, show); resetField(() => root, () => { value.reset(); sync(); }); return <fieldset ref={root} id={props.id} {...owned('radio-group', 'root', props.invalid ? 'invalid' : '')} disabled={props.disabled} aria-describedby={[props.helpId, props.invalid ? props.errorId : undefined].filter(Boolean).join(' ') || undefined} onFocusIn={event=>{if(!entryDirection||root.contains(event.relatedTarget as Node))return;const direction=entryDirection;entryDirection=undefined;const inputs=[...root.querySelectorAll<HTMLInputElement>('input:not(:disabled)')];(direction==='backward'?inputs.at(-1):inputs[0])?.focus();}} data-krds-appearance={props.appearance ?? 'default'} data-krds-size={props.size ?? 'medium'} onKeyDown={event => { if (ignoredKey(event) || !['Tab', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key))
    return; const inputs = [...root.querySelectorAll<HTMLInputElement>('input:not(:disabled)')]; const index = inputs.indexOf(document.activeElement as HTMLInputElement); if (index < 0)
    return; const next = event.key === 'Home' ? 0 : event.key === 'End' ? inputs.length - 1 : index + (['ArrowLeft', 'ArrowUp'].includes(event.key) || (event.key === 'Tab' && event.shiftKey) ? -1 : 1); if (event.key === 'Tab') {
    if (next < 0 || next >= inputs.length)
        return;
    event.preventDefault();
    inputs[next]!.focus();
}
else {
    event.preventDefault();
    const input = inputs[(next + inputs.length) % inputs.length]!;
    input.focus();
    value.request(input.value);
    sync();
} }}><legend {...owned('radio-group', 'legend')}>{props.label}</legend><For each={stableOptions()}>{(option,index) => <div {...owned('radio-group', 'item', `${value.read() === option.value ? 'checked' : 'unchecked'}${props.disabled || option.disabled ? ' disabled' : ''}`)}><input id={option.id??`${uid}-${index()}`} {...owned('radio-group', 'control')} type="radio" name={props.name ?? uid} value={option.value} checked={value.read() === option.value} disabled={props.disabled || option.disabled} required={props.required} tabindex={0} onChange={event => { value.request(event.currentTarget.value); sync(); }}/><label for={option.id??`${uid}-${index()}`} {...owned('radio-group', 'label')}>{option.label}<span {...owned('radio-group', 'indicator')} aria-hidden="true"/></label></div>}</For></fieldset>; }
