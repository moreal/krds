import { $, component$, useSignal, Slot, useId, useComputed$, useVisibleTask$, useTask$, type JSXChildren, type QRL } from '@builder.io/qwik';
import { identifierText, type IdentifierContract } from '@unofficial-krds/contracts';
import { owned, states, safeRel, useField, useReset, useNarrow, usable, focusTarget, restore, ignoredKey, type NativeContract } from '../../internal/catalog';
export type IdentifierProps = NativeContract<IdentifierContract>;
export const Identifier = component$<IdentifierProps>((props) => { return <section {...owned('identifier', 'root', props.theme ?? 'light')} data-krds-theme={props.theme ?? 'light'} aria-label={props.institutionName}><img {...owned('identifier', 'logo')} src={props.logo.src} alt={props.institutionName}/><p {...owned('identifier', 'text')}>{identifierText(props)}</p></section>; });
