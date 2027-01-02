import { createMemo, createSignal, createUniqueId, For, omit, onSettled, untrack } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { AccessibleName, ControlledValue, TabsIds } from '@unofficial-krds/contracts';
import { useKrdsEnvironment } from '../../providers';
import { settleThenNotify, validateConfiguration } from '../../internal/catalog';

export interface TabItem {
  value: string;
  label: JSX.Element | (() => JSX.Element);
  content: JSX.Element | (() => JSX.Element);
  disabled?: boolean;
  /** Stable tab ID; its panel uses this ID followed by "-panel". */
  id?: string;
}
export type TabsProps = ControlledValue<string> & AccessibleName<JSX.Element> & Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> & {
  items: readonly TabItem[];
  label?: JSX.Element;
  activationMode?: 'manual' | 'automatic';
  orientation?: 'horizontal' | 'vertical';
};

const rendered = (element: JSX.Element | (() => JSX.Element)) => typeof element === 'function' ? element() : element;
const focusableSelector = 'a[href],button:not(:disabled),input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"]),[contenteditable="true"]';

/** Native Solid tabs. All enabled tabs participate in sequential keyboard navigation. */
export function Tabs<const Id extends string, const Used extends string>(props: TabsProps & TabsIds<TabItem, Id, Used>) {
  const rest = omit(props, 'items', 'label', 'value', 'defaultValue', 'onValueChange', 'activationMode', 'orientation', 'id', 'aria-label', 'aria-labelledby');
  const environment = useKrdsEnvironment();
  const generated = `krds-tabs-${createUniqueId()}`;
  // `false` is Solid 2's attribute-removal value; like `undefined` it selects the generated id.
  const rootId = () => props.id === undefined || props.id === false ? generated : props.id;
  const hasVisibleLabel = () => props.label != null && typeof props.label !== 'boolean' && (typeof props.label !== 'string' || !!props.label.trim());
  const ariaLabel = () => (props['aria-label'] || '').trim() || undefined;
  const ariaLabelledby = () => (props['aria-labelledby'] || '').trim() || undefined;
  const { controlled, initial } = untrack(() => {
    const controlled = props.value !== undefined;
    if (controlled && props.defaultValue !== undefined) throw new TypeError('Tabs cannot combine value and defaultValue');
    return { controlled, initial: props.defaultValue ?? props.items.find(item => !item.disabled)?.value ?? '' };
  });
  const [internal, setInternal] = createSignal(initial);
  const ids = new Map<string, string>();
  const tabId = (item: TabItem) => {
    if (item.id) return item.id;
    if (!ids.has(item.value)) ids.set(item.value, `${generated}-item-${ids.size + 1}`);
    return ids.get(item.value)!;
  };
  const validSelection = () => {
    if ((props.value !== undefined) !== controlled) throw new TypeError('Tabs cannot change controlled mode');
    if (props.activationMode !== undefined && !['manual', 'automatic'].includes(props.activationMode)) throw new TypeError('Invalid Tabs activationMode');
    if (props.orientation !== undefined && !['horizontal', 'vertical'].includes(props.orientation)) throw new TypeError('Invalid Tabs orientation');
    if (!hasVisibleLabel() && !ariaLabel() && !ariaLabelledby()) throw new TypeError('Tabs requires an accessible tablist label');
    const values = new Set<string>(); const domIds = new Set<string>([rootId(), `${rootId()}-label`]);
    for (const item of props.items) {
      if (typeof item.value !== 'string' || !item.value.trim() || values.has(item.value)) throw new TypeError('Tabs requires unique nonempty item values');
      values.add(item.value);
      if (item.id !== undefined && !item.id.trim()) throw new TypeError('Tabs item IDs cannot be empty');
      for (const id of [tabId(item), `${tabId(item)}-panel`]) {
        if (domIds.has(id)) throw new TypeError('Tabs requires unique item IDs');
        domIds.add(id);
      }
    }
    const value = controlled ? props.value! : internal();
    const enabled = props.items.filter(item => !item.disabled);
    if (enabled.length ? !enabled.some(item => item.value === value) : value !== '') throw new TypeError('Tabs selection must identify an enabled item');
    return value;
  };
  validateConfiguration(validSelection);
  const selected = createMemo(validSelection);
  let list!: HTMLDivElement;
  let pointerFocused: string | undefined;
  let pointerId: number | undefined;
  let pointerTarget: HTMLButtonElement | undefined;
  const clearPointer = () => { pointerId = undefined; pointerTarget = undefined; pointerFocused = undefined; };
  onSettled(() => {
    const doc = list.ownerDocument;
    const endPointer = (event: PointerEvent) => {
      if (pointerId !== event.pointerId || !pointerTarget?.contains(event.target as Node) || event.button !== 0 || !event.isPrimary) clearPointer();
      pointerId = undefined;
    };
    doc.addEventListener('pointerdown', clearPointer, true); doc.addEventListener('pointerup', endPointer, true);
    // Capture release is not cancellation: its corresponding click can follow lostpointercapture.
    doc.addEventListener('pointercancel', clearPointer, true);
    doc.addEventListener('keydown', clearPointer, true); doc.defaultView?.addEventListener('blur', clearPointer);
    return () => {
      doc.removeEventListener('pointerdown', clearPointer, true); doc.removeEventListener('pointerup', endPointer, true);
      doc.removeEventListener('pointercancel', clearPointer, true);
      doc.removeEventListener('keydown', clearPointer, true); doc.defaultView?.removeEventListener('blur', clearPointer); clearPointer();
    };
  });
  const request = (item: TabItem) => {
    if (item.disabled || item.value === selected()) return;
    settleThenNotify(controlled ? undefined : () => setInternal(item.value), () => props.onValueChange?.({ value: item.value }));
  };
  const navigate = (event: KeyboardEvent, item: TabItem) => {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
    const enabled = props.items.filter(option => !option.disabled);
    const index = enabled.findIndex(option => option.value === item.value);
    const previous = props.orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
    const next = props.orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
    let target: TabItem | undefined;
    if (event.key === previous) target = enabled[(index - 1 + enabled.length) % enabled.length];
    else if (event.key === next) target = enabled[(index + 1) % enabled.length];
    else if (event.key === 'Home') target = enabled[0];
    else if (event.key === 'End') target = enabled[enabled.length - 1];
    if (!target) return;
    event.preventDefault();
    Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]')).find(tab => tab.id === tabId(target!))?.focus();
  };
  return <div {...rest} id={rootId()} dir={rest.dir ?? environment.direction()} data-krds-component="tabs" data-krds-part="root" data-krds-state="">
    {hasVisibleLabel() && <div id={`${rootId()}-label`}>{props.label}</div>}
    <div ref={list} role="tablist" aria-label={ariaLabel()} aria-labelledby={ariaLabelledby() ?? (hasVisibleLabel() ? `${rootId()}-label` : undefined)} aria-orientation={props.orientation ?? 'horizontal'} data-krds-component="tabs" data-krds-part="list" data-krds-state="" data-krds-orientation={props.orientation ?? 'horizontal'}>
      <For each={props.items}>{item => <button type="button" role="tab" id={tabId(item)} disabled={item.disabled} tabindex={item.disabled ? -1 : 0} aria-selected={selected() === item.value ? 'true' : 'false'} aria-controls={`${tabId(item)}-panel`} data-krds-component="tabs" data-krds-part="trigger" data-krds-state={[selected() === item.value && 'selected', item.disabled && 'disabled'].filter(Boolean).join(' ')}
        onPointerDown={event => { if (event.button === 0 && event.isPrimary) { pointerId = event.pointerId; pointerTarget = event.currentTarget; pointerFocused = undefined; } }}
        onFocus={event => { if (props.activationMode === 'automatic') { if (pointerTarget === event.currentTarget) pointerFocused = item.value; request(item); } }}
        onBlur={event => { if (!list.contains(event.relatedTarget as Node | null)) clearPointer(); }}
        onClick={event => { const paired = event.detail > 0 && pointerFocused === item.value && pointerTarget === event.currentTarget; clearPointer(); if (!paired) request(item); }}
        onKeyDown={event => navigate(event, item)}>{rendered(item.label)}</button>}</For>
    </div>
    <For each={props.items}>{item => {
      let panel!: HTMLDivElement;
      const [hasFocusable, setHasFocusable] = createSignal(false);
      const inspect = () => {
        const first = Array.from(panel.childNodes).find(node => node.nodeType === 1 || (node.nodeType === 3 && !!node.textContent?.trim()));
        const element = first?.nodeType === 1 ? first as HTMLElement : undefined;
        const style = element?.ownerDocument.defaultView?.getComputedStyle(element);
        setHasFocusable(!!element && element.matches(focusableSelector) && element.tabIndex >= 0 && !element.closest('[hidden],[inert]') && !element.matches(':disabled') && style?.visibility !== 'hidden' && element.getClientRects().length > 0);
      };
      onSettled(() => { inspect(); const observer = new MutationObserver(inspect); observer.observe(panel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'tabindex', 'hidden', 'href', 'style', 'class'] }); return () => observer.disconnect(); });
      return <div ref={panel} role="tabpanel" id={`${tabId(item)}-panel`} aria-labelledby={tabId(item)} hidden={selected() !== item.value} tabindex={hasFocusable() ? undefined : 0} data-krds-component="tabs" data-krds-part="panel" data-krds-state={selected() === item.value ? 'active' : 'inactive'}>{rendered(item.content)}</div>;
    }}</For>
  </div>;
}
