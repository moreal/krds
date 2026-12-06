import { untrack, createEffect, createUniqueId } from 'solid-js';
import type { TextareaContract } from '@unofficial-krds/contracts';
import { owned, stateValue, resetField } from '../../internal/catalog';
export type TextareaProps = TextareaContract;
export function Textarea(props: TextareaProps) { const uid = createUniqueId(); const value = stateValue(() => props.value, () => props.defaultValue, () => '', value => props.onValueChange?.({ value }));
  // The native control starts from a one-time snapshot; later values are written imperatively by sync().
  const initialValue=untrack(value.read); let input!: HTMLTextAreaElement; let composing = false; let lastComposition: string | undefined; const show = (next: string) => { if (input && !composing)
    input.value = next; }; const sync = () => show(value.read()); createEffect(value.read, show); resetField(() => input, () => { composing = false; value.reset(); sync(); }); const commit = () => { const next = input.value; if (next !== value.read())
    value.request(next); sync(); };
    // The control spells out its data attributes. With a spread, Solid 2 re-applies `value` whenever any attribute changes, which wipes an IME draft.
    return <div {...owned('textarea', 'root', props.invalid ? 'invalid' : '')}><label {...owned('textarea', 'label')} for={props.id ?? uid}>{props.label}</label><textarea ref={input} id={props.id ?? uid} data-krds-component="textarea" data-krds-part="control" data-krds-state="" rows={props.rows ?? 5} name={props.name} value={initialValue} disabled={props.disabled} required={props.required} readonly={props.readOnly} maxlength={props.maxLength} aria-invalid={props.invalid ? 'true' : undefined} aria-describedby={[props.helpId, props.invalid ? props.errorId : undefined].filter(Boolean).join(' ') || undefined} onCompositionStart={() => { composing = true; }} onCompositionEnd={() => { composing = false; lastComposition = input.value; commit(); queueMicrotask(() => lastComposition = undefined); }} onInput={event => { if (composing || event.isComposing)
    return; if (lastComposition === event.currentTarget.value) {
    sync();
    return;
} commit(); }}/><span {...owned('textarea', 'count')} aria-live={undefined}>{value.read().length}{props.maxLength !== undefined ? ` / ${props.maxLength}` : ''}</span></div>; }
