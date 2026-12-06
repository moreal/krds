import { createEffect, createSignal, createUniqueId, flush, For, omit, onSettled, Show, untrack } from 'solid-js';
import { isServer, type JSX } from '@solidjs/web';
import type { SelectOption, ValueChangeDetails } from '@unofficial-krds/contracts';
import { rethrowToBoundary } from '../../internal/catalog';

export interface NativeSelectProps extends Omit<JSX.SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'value' | 'size' | 'multiple'> {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  label?: JSX.Element;
  hint?: JSX.Element;
  error?: JSX.Element;
  invalid?: boolean;
  size?: 'small' | 'medium' | 'large';
  onValueChange?: (details: ValueChangeDetails<string>) => void;
}

/** Platform single-select with authoritative Solid state and native form participation. */
export function NativeSelect(props: NativeSelectProps): JSX.Element {
  const native = omit(props, 'options', 'value', 'defaultValue', 'label', 'hint', 'error', 'invalid', 'size', 'id', 'disabled', 'onValueChange', 'onChange', 'ref', 'aria-describedby');
  const generatedId = `krds-select-${createUniqueId()}`;
  // `false` is Solid 2's attribute-removal value; like `undefined` it selects the generated id.
  const id = () => props.id === undefined || props.id === false ? generatedId : props.id;
  // The controlled mode is fixed at creation and the uncontrolled default is captured once, by contract.
  const { controlled, initialValue } = untrack(() => {
    const controlled = props.value !== undefined;
    if (controlled && props.defaultValue !== undefined) throw new TypeError('NativeSelect value and defaultValue are mutually exclusive');
    return { controlled, initialValue: controlled ? props.value! : props.defaultValue ?? props.options.find(option => !option.disabled)?.value ?? '' };
  });
  const [uncontrolledValue, setUncontrolledValue] = createSignal(initialValue);
  const value = () => controlled ? props.value! : uncontrolledValue();
  const state = () => [props.disabled && 'disabled', props.invalid && 'invalid'].filter(Boolean).join(' ');
  let control!: HTMLSelectElement;
  let labelElement: HTMLLabelElement | undefined;
  let disposed = false;

  function validate() {
    if ((props.value !== undefined) !== controlled) throw new TypeError('NativeSelect cannot change controlled mode');
    if (controlled && props.defaultValue !== undefined) throw new TypeError('NativeSelect value and defaultValue are mutually exclusive');
    if (!['small', 'medium', 'large'].includes(props.size ?? 'medium')) throw new TypeError('Invalid NativeSelect size');
    const values = new Set<string>();
    for (const option of props.options) {
      if (typeof option.value !== 'string' || typeof option.label !== 'string' || values.has(option.value)) throw new TypeError('NativeSelect options require unique string values and string labels');
      values.add(option.value);
    }
    if (typeof value() !== 'string' || (value() !== '' && !values.has(value()))) throw new TypeError('NativeSelect value must exist in options');
    if (props.label == null && !(props['aria-label'] || '').trim() && !(props['aria-labelledby'] || '').trim()) throw new TypeError('NativeSelect requires an accessible name');
  }
  // Configuration errors throw from render() with their own type, before anything mounts.
  untrack(validate);

  function requireAccessibleName(hasLabel: boolean, ariaLabel: string | false | undefined, ariaLabelledby: string | false | undefined) {
    // Conservative presence guard, not a complete accessible-name computation.
    // Preserve visually hidden text and native image text alternatives; ignore
    // decorative descendants without rejecting fields in inactive ancestors.
    const accessibleLabel = hasLabel ? labelElement?.cloneNode(true) as HTMLLabelElement | undefined : undefined;
    accessibleLabel?.querySelectorAll('[aria-hidden="true"], [hidden]').forEach(element => element.remove());
    const hasImageAlternative = [...accessibleLabel?.querySelectorAll('img[alt], [role="img"][aria-label]') ?? []]
      .some(element => Boolean(element.getAttribute('alt')?.trim() || element.getAttribute('aria-label')?.trim()));
    if (!(ariaLabel || '').trim() && !(ariaLabelledby || '').trim() && !accessibleLabel?.textContent?.trim() && !hasImageAlternative) throw new TypeError('NativeSelect requires an accessible name');
  }

  function applySelection(selectedValue: string, options: readonly SelectOption[]) {
    if (!control) return;
    if (selectedValue === '' && !options.some(option => option.value === '')) control.selectedIndex = -1;
    else control.value = selectedValue;
  }
  const restoreSelection = () => applySelection(value(), props.options);

  const handleChange: JSX.ChangeEventHandler<HTMLSelectElement, Event> = event => {
    const next = event.currentTarget.value;
    const option = props.options.find(option => option.value === next);
    try {
      if (!props.disabled && option && !option.disabled && next !== value()) {
        // Settle the accepted local value before the host hears about it, as Solid 1 did synchronously.
        if (!controlled) { setUncontrolledValue(next); flush(); }
        props.onValueChange?.({ value: next });
      }
      const handler = props.onChange;
      if (typeof handler === 'function') handler(event);
      else if (handler) handler[0](handler[1], event);
    } finally {
      // A declined controlled request does not invalidate a Solid dependency.
      restoreSelection();
    }
  };

  const root = <div data-krds-component="native-select" data-krds-part="root" data-krds-state={state()}>
    <Show when={props.label != null}><label ref={element => { labelElement = element; }} for={id()} data-krds-component="native-select" data-krds-part="label" data-krds-state="">{props.label}</label></Show>
    <select {...native} ref={[element => { control = element; }, props.ref]}
      id={id()} disabled={props.disabled} aria-invalid={props.invalid ? 'true' : undefined}
      aria-describedby={[props['aria-describedby'], props.hint != null && `${id()}-hint`, props.error != null && `${id()}-error`].filter(Boolean).join(' ') || undefined}
      onChange={handleChange} data-krds-component="native-select" data-krds-part="control" data-krds-state={state()} data-krds-size={props.size ?? 'medium'}>
      {/* `selected` marks the initial (and server) markup once; the effect below owns the live selection through `select.value`,
          since per-option bindings fight the single-select deselection the browser applies to sibling options. */}
      <For each={props.options}>{option => <option value={option.value} selected={untrack(() => option.value === value())} disabled={option.disabled}>{option.label}</option>}</For>
    </select>
    <Show when={props.hint != null}><div id={`${id()}-hint`} data-krds-component="native-select" data-krds-part="hint" data-krds-state="">{props.hint}</div></Show>
    <Show when={props.error != null}><div id={`${id()}-error`} data-krds-component="native-select" data-krds-part="error" data-krds-state="">{props.error}</div></Show>
  </div>;

  // The label content is rendered synchronously above, so a missing accessible name also throws from render().
  // The server renders strings, not DOM, so the name is checked where the DOM exists.
  if (!isServer) untrack(() => requireAccessibleName(props.label != null, props['aria-label'], props['aria-labelledby']));
  createEffect(() => {
    validate();
    // A fresh record on every run: option objects or the value changing must reapply the native selection.
    return { hasLabel: props.label != null, label: props.label, ariaLabel: props['aria-label'], ariaLabelledby: props['aria-labelledby'], value: value(), options: props.options };
  }, { effect: ({ hasLabel, ariaLabel, ariaLabelledby, value, options }) => {
    requireAccessibleName(hasLabel, ariaLabel, ariaLabelledby);
    applySelection(value, options);
  }, error: rethrowToBoundary });
  onSettled(() => {
    const ownerDocument = control.ownerDocument;
    const reset = (event: Event) => {
      if (event.target !== control.form) return;
      queueMicrotask(() => {
        if (disposed || event.defaultPrevented || event.target !== control.form) return;
        if (!controlled) { setUncontrolledValue(initialValue); flush(); }
        restoreSelection();
      });
    };
    ownerDocument.addEventListener('reset', reset, true);
    // A one-time reapplication once the options are in the document; the effect above follows later changes.
    untrack(restoreSelection);
    return () => { disposed = true; ownerDocument.removeEventListener('reset', reset, true); };
  });
  return root;
}
