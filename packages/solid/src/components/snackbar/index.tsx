import { Show, createEffect, createSignal, onSettled } from 'solid-js';
import type { SnackbarContract } from '@unofficial-krds/contracts';
import { owned, restore, usable, safeRel, savedFocusAncestors } from '../../internal/catalog';
import { notificationLifetime } from '../../internal/notification';
export type SnackbarProps = SnackbarContract;
export function Snackbar(props: SnackbarProps) { const [hover, setHover] = createSignal(false), [focused, setFocused] = createSignal(false); let root: HTMLDivElement | undefined; let initiator: HTMLElement | undefined; let lastId: string | undefined; let focusOwned = false; let focusedControl:HTMLElement|undefined;let ancestors:HTMLElement[]=[]; const generation = notificationLifetime(() => props.message ? JSON.stringify([props.message.id,props.message.title,props.message.text,props.message.error,props.message.icon,props.action,props.durationMs??null]) : null, () => props.durationMs ?? null, () => hover() || focused() || Boolean(props.message?.actionPending), generation => { if (props.message)
    props.onDismiss({ id: props.message.id, reason: 'timeout', generation }); });
  const linkAction = () => { const action = props.action; return action?.kind === 'link' ? action : undefined; };
  // Compute names the host inputs that start a new focus generation; apply owns the focus bookkeeping.
  createEffect(() => { const id=props.message?.id;props.action;props.action?.kind;props.action?.id;props.message; return id; }, id => {
    if(id&&!lastId){initiator=usable(document.activeElement)?document.activeElement:undefined;ancestors=savedFocusAncestors(initiator);}
    if(!id){setHover(false);setFocused(false);}
    const lostGeneration=lastId&&lastId!==id;const priorControl=focusedControl;
    queueMicrotask(()=>{if(focusOwned&&(lostGeneration||priorControl&&!usable(priorControl))){if(usable(document.activeElement)&&root?.contains(document.activeElement)){focusedControl=document.activeElement;setFocused(true);return;}if(!usable(document.activeElement)||document.activeElement===document.body)restore(initiator,props.fallbackFocusId,ancestors);focusOwned=false;focusedControl=undefined;setFocused(false);}});
    lastId=id;
  }); onSettled(() => () => { if(focusOwned)queueMicrotask(()=>restore(initiator,props.fallbackFocusId,ancestors)); }); return <Show when={props.message}>{message => <div ref={root} {...owned('snackbar', 'root', message().actionPending ? 'open action-pending' : message().error ? 'open error' : 'open')} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onFocusIn={event => { setFocused(true); focusOwned = true; focusedControl=event.target as HTMLElement; }} onFocusOut={event => { if (!root?.contains(event.relatedTarget as Node)) {
    setFocused(false);
    if (usable(event.relatedTarget as Element))
        focusOwned = false;
} }}><div role="status" aria-live="polite" aria-atomic="true"><Show when={message().icon}><span {...owned('snackbar', 'icon')} aria-hidden="true">{message().icon}</span></Show><strong {...owned('snackbar', 'title')}>{message().title}</strong><p {...owned('snackbar', 'message')}>{message().text}</p><Show when={message().error}><p>{message().error}</p></Show></div><Show when={props.action}>{action => <Show when={linkAction()} fallback={<button type="button" {...owned('snackbar', 'action')} disabled={message().actionPending} onClick={() => props.onAction?.({ id: message().id, generation: generation(), actionId: action().id })}>{action().label}</button>}>{link => <a {...owned('snackbar', 'action')} href={link().href} target={link().target} rel={safeRel(link().target, link().rel)}>{link().label}{link().target === '_blank' ? ' (새 창)' : ''}</a>}</Show>}</Show><button type="button" {...owned('snackbar', 'close')} aria-label="알림 닫기" onClick={() => props.onDismiss({ id: message().id, reason: 'close', generation: generation() })}>닫기</button></div>}</Show>; }
