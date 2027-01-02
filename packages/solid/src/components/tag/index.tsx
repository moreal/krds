import { For, Show, createSignal, createEffect, createUniqueId, onSettled, untrack } from 'solid-js';
import type { TagContract, TagIds } from '@unofficial-krds/contracts';
import { owned, keyedItems, focusTarget, ignoredKey } from '../../internal/catalog';

export type TagProps = TagContract;
export function Tag<const Id extends string, const Used extends string>(props: TagProps & TagIds<Id, Used>) {
  const [more, setMore] = createSignal(false);
  const visible = () => more() ? props.items : props.items.slice(0, props.visibleCount);
  const items = keyedItems(visible);
  const uid = createUniqueId();
  const [active, setActive] = createSignal(untrack(() => props.items.find(item => !item.disabled)?.id));
  let list!: HTMLUListElement; onSettled(()=>{const entry=(event:KeyboardEvent)=>{if(event.key==='Tab'&&!list.contains(event.target as Node))setActive(visible().find(item=>!item.disabled)?.id);};document.addEventListener('keydown',entry,true);return ()=>document.removeEventListener('keydown',entry,true);});
  let pending: { id: string; order: string[] } | undefined;
  let clearing = false;
  let armed: HTMLButtonElement | undefined;
  const control = (id: string) => document.getElementById(`${uid}-${id}`);
  createEffect(() => ({ eligible: visible().filter(item => !item.disabled).map(item => item.id), ids: props.items.map((item): string => item.id), active: active() }), ({ eligible, ids, active }) => {
    if (!eligible.includes(active ?? '')) setActive(eligible[0]);
    if (clearing && !ids.length) {
      clearing = false;
      queueMicrotask(() => { if (document.activeElement === document.body) focusTarget(list); });
    }
    if (pending && !ids.includes(pending.id)) {
      const { id, order } = pending;
      pending = undefined;
      const index = order.indexOf(id);
      const destination = order.slice(0, index).reverse().find(id => eligible.includes(id)) ?? order.slice(index + 1).find(id => eligible.includes(id));
      if (destination) setActive(destination);
      queueMicrotask(() => focusTarget(destination ? control(destination) : list));
    }
  });
  const activate = (id: string) => {
    if (props.mode === 'removable') {
      pending = { id, order: props.items.map(item => item.id) };
      props.onRemove?.({ id });
    } else if (props.mode === 'toggle') {
      props.onSelectionChange?.({ ids: props.selectedIds?.includes(id) ? props.selectedIds.filter(value => value !== id) : [...(props.selectedIds ?? []), id] });
    } else if (props.mode === 'add-filter') {
      props.onAdd?.({ id });
      queueMicrotask(() => { if (props.appliedBarId) focusTarget(document.getElementById(props.appliedBarId)); });
    }
  };
  const keydown = (event: KeyboardEvent & { currentTarget: HTMLButtonElement }) => {
    if (!['Enter', ' '].includes(event.key)) return;
    const ignored = ignoredKey(event);
    event.preventDefault();
    if (!ignored && !event.repeat) armed = event.currentTarget;
  };
  const keyup = (event: KeyboardEvent & { currentTarget: HTMLButtonElement }) => {
    if (!['Enter', ' '].includes(event.key)) return;
    const target = armed;
    armed = undefined;
    const ignored = ignoredKey(event);
    event.preventDefault();
    if (!ignored && target === event.currentTarget) target.click();
  };
  return <div role={props.mode&&props.mode!=='static'?'group':undefined} aria-label={props.mode&&props.mode!=='static'?'옵션 태그':undefined} {...owned('tag')} data-krds-mode={props.mode ?? 'static'}>
    <ul ref={list} tabindex={-1} {...owned('tag', 'list')} onKeyDown={event => {
      if (ignoredKey(event) || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const controls = [...list.querySelectorAll<HTMLElement>('button:not(:disabled),a[href]')];
      if (!controls.length) return;
      event.preventDefault();
      const index = controls.indexOf(document.activeElement as HTMLElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? controls.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + controls.length) % controls.length;
      controls[next]!.focus();
    }}><For each={items()}>{item => <li {...owned('tag', 'item', props.selectedIds?.includes(item.id) ? 'selected' : '')}>
      <Show when={props.mode === 'link'} fallback={<Show when={['toggle', 'add-filter'].includes(props.mode ?? '')} fallback={<>
        <span {...owned('tag', 'label')}>{item.label}</span><Show when={props.mode === 'removable'}><button id={`${uid}-${item.id}`} type="button" {...owned('tag', 'remove')} disabled={item.disabled} tabindex={!item.disabled && active() === item.id ? 0 : -1} onFocus={() => setActive(item.id)} onBlur={() => { armed = undefined; }} aria-label={`${item.label} 옵션 삭제`} onKeyDown={keydown} onKeyUp={keyup} onClick={() => activate(item.id)}>×</button></Show>
      </>}><button id={`${uid}-${item.id}`} type="button" {...owned('tag', 'label')} disabled={item.disabled} tabindex={!item.disabled && active() === item.id ? 0 : -1} onFocus={() => setActive(item.id)} onBlur={() => { armed = undefined; }} aria-pressed={props.mode === 'toggle' ? (props.selectedIds?.includes(item.id) ? 'true' : 'false') : undefined} aria-label={props.mode === 'add-filter' ? `${item.label} 필터 옵션 추가` : undefined} onKeyDown={keydown} onKeyUp={keyup} onClick={() => activate(item.id)}>{item.label}</button></Show>}>
        <a id={`${uid}-${item.id}`} href={item.disabled ? undefined : item.href} aria-disabled={item.disabled ? 'true' : undefined} tabindex={!item.disabled && active() === item.id ? 0 : -1} onFocus={() => setActive(item.id)}>{item.label}</a>
      </Show>
    </li>}</For></ul>
    <Show when={props.visibleCount !== undefined && props.items.length > props.visibleCount}><button type="button" {...owned('tag', 'more', more() ? 'expanded' : '')} aria-expanded={more() ? 'true' : 'false'} onClick={() => setMore(value => !value)}>{more() ? '접기' : '더 보기'}</button></Show>
    <Show when={props.mode === 'removable' && props.onClear && props.items.length}><button type="button" {...owned('tag', 'clear')} onClick={() => { clearing = true; props.onClear?.(); }}>전체 삭제</button></Show>
  </div>;
}
