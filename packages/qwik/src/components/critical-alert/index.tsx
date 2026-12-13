import { $, component$, useSignal, Slot, useId, useComputed$, useVisibleTask$, useTask$, type JSXChildren, type QRL } from '@builder.io/qwik';
import type { CriticalAlertContract } from '@unofficial-krds/contracts';
import { owned, states, safeRel, useField, useReset, useNarrow, usable, focusTarget, restore, ignoredKey, type NativeContract } from '../../internal/catalog';
export type CriticalAlertProps = NativeContract<CriticalAlertContract>;
export const CriticalAlert = component$<CriticalAlertProps>((props) => { return <section {...owned('critical-alert')} data-krds-urgency={props.urgency} role="banner" aria-label={props.label}><strong {...owned('critical-alert', 'label')}>{props.label}</strong><p {...owned('critical-alert', 'message')}>{props.message}</p>{props.details && <a {...owned('critical-alert', 'link')} href={props.details.href} title={props.details.destinationTitle}>{props.details.label}</a>}</section>; });
