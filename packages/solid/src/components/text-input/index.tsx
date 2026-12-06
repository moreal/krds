import { Show, untrack, createEffect, createUniqueId } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { TextInputContract } from '@unofficial-krds/contracts';
import { owned, stateValue, resetField } from '../../internal/catalog';
export type TextInputProps = TextInputContract;
export function TextInput(props: TextInputProps) { const uid = createUniqueId(); const value = stateValue(() => props.value, () => props.defaultValue, () => '', value => props.onValueChange?.({ value }));
  // The native control starts from a one-time snapshot; later values are written imperatively by sync().
  const initialValue=untrack(value.read); const invalid=()=>Boolean(props.invalid||props.status==='error');let input!: HTMLInputElement; let composing = false; let lastComposition: string | undefined; const show = (next: string) => { if (input && !composing)
    input.value = next; }; const sync = () => show(value.read()); createEffect(value.read, show); resetField(() => input, () => { composing = false; value.reset(); sync(); }); const commit = () => { const next = input.value; if (next !== value.read())
    value.request(next); sync(); };
    // The control spells out its data attributes. With a spread, Solid 2 re-applies `value` whenever any attribute changes, which wipes an IME draft.
    return <div data-krds-size={props.size??'medium'} data-krds-status={props.status??(props.invalid?'error':'default')} {...owned('text-input', 'root', invalid() ? 'invalid' : '')}><label {...owned('text-input', 'label')} for={props.id ?? uid}>{props.label}</label><input ref={input} id={props.id ?? uid} data-krds-component="text-input" data-krds-part="control" data-krds-state="" type={props.type ?? 'text'} autocomplete={props.autocomplete} inputmode={props.inputMode as JSX.HTMLAttributes<HTMLInputElement>['inputmode']} minlength={props.minLength} pattern={props.pattern} name={props.name} value={initialValue} disabled={props.disabled} required={props.required} readonly={props.readOnly} maxlength={props.maxLength} aria-invalid={invalid() ? 'true' : undefined} aria-describedby={[props.helpId, invalid() ? props.errorId : undefined].filter(Boolean).join(' ') || undefined} onCompositionStart={() => { composing = true; }} onCompositionEnd={() => { composing = false; lastComposition = input.value; commit(); queueMicrotask(() => lastComposition = undefined); }} onInput={event => { if (composing || event.isComposing)
    return; if (lastComposition === event.currentTarget.value) {
    sync();
    return;
} commit(); }}/><Show when={props.iconAction}>{action => <button type="button" {...owned('text-input', 'icon-action')} disabled={props.disabled} onClick={() => action().onAction()}>{action().label}</button>}</Show></div>; }
