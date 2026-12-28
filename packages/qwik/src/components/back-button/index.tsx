import { $, component$, useSignal } from '@builder.io/qwik';
import { hostAccepted, type BackButtonContract } from '@unofficial-krds/contracts';
import { owned, type NativeContract } from '../../internal/catalog';
export type BackButtonProps = NativeContract<BackButtonContract>;
export const BackButton = component$<BackButtonProps>((props) => {
  if (props.dirty && (props.canGoBack || props.fallbackHref) && !props.requestConfirmation$) throw new TypeError('Dirty navigation requires confirmation.');
  const pending = useSignal(false);
  const activate$ = $(async (fallback: boolean) => {
    if (pending.value) return;
    if (!props.dirty) {
      if (!fallback) await props.onBackRequest$({ reason: 'activate' });
      return;
    }
    pending.value = true;
    try {
      if (await hostAccepted(props.requestConfirmation$!)) await props.onBackRequest$({ reason: 'confirmed' });
    } finally {
      pending.value = false;
    }
  });
  const state = pending.value ? 'pending-confirmation' : '';
  return <>
    {!props.canGoBack && props.fallbackHref
      // The first click resumes lazily, so the dirty link is held declaratively instead of in the handler.
      ? <a {...owned('back-button', 'root', state)} href={props.fallbackHref} aria-busy={pending.value || undefined} preventdefault:click={!!props.dirty || pending.value} onClick$={event => { if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return; return activate$(true); }}>{props.label ?? '뒤로가기'}</a>
      : <button type="button" {...owned('back-button', 'root', state)} disabled={!props.canGoBack} aria-busy={pending.value || undefined} onClick$={() => activate$(false)}><span {...owned('back-button', 'icon')} aria-hidden="true">←</span><span {...owned('back-button', 'label')}>{props.label ?? '뒤로가기'}</span></button>}
  </>;
});
