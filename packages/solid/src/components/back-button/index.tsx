import { Show, createSignal, onSettled } from 'solid-js';
import { hostAccepted, type BackButtonContract } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';

export type BackButtonProps = BackButtonContract;
export function BackButton(props: BackButtonProps) {
  const [pending, setPending] = createSignal(false);
  validateConfiguration(() => { if (props.dirty && (props.canGoBack || props.fallbackHref) && !props.requestConfirmation) throw new TypeError('Dirty navigation requires confirmation.'); });
  let alive = true;
  let generation = 0;
  onSettled(() => () => { alive = false; generation++; });
  const activate = async (event: MouseEvent, fallback = false) => {
    if (fallback && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)) return;
    if (pending()) { event.preventDefault(); return; }
    if (!props.dirty) {
      if (!fallback) props.onBackRequest({ reason: 'activate' });
      return;
    }
    event.preventDefault();
    const token = ++generation;
    setPending(true);
    const accepted = await hostAccepted(() => props.requestConfirmation!());
    if (!alive || token !== generation) return;
    setPending(false);
    if (accepted) props.onBackRequest({ reason: 'confirmed' });
  };
  return <Show when={!props.canGoBack && props.fallbackHref} fallback={<button type="button" {...owned('back-button', 'root', pending() ? 'pending-confirmation' : '')} disabled={!props.canGoBack && !props.fallbackHref} aria-busy={pending() ? 'true' : undefined} onClick={event => void activate(event)}><span {...owned('back-button', 'icon')} aria-hidden="true">←</span><span {...owned('back-button', 'label')}>{props.label ?? '뒤로가기'}</span></button>}>
      <a {...owned('back-button', 'root', pending() ? 'pending-confirmation' : '')} href={props.fallbackHref} aria-busy={pending() ? 'true' : undefined} onClick={event => void activate(event, true)}>{props.label ?? '뒤로가기'}</a>
    </Show>;
}
