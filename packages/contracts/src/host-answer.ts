/**
 * Whether a host verifier or confirmation accepted: only `true`, or a promise of `true`. False, no answer,
 * any other value, a rejection or a throw all decline (specs/components/coach-mark.md: only true advances;
 * false, rejection and absence do not). The host is asked synchronously.
 */
export function hostAccepted(answer: () => boolean | PromiseLike<boolean> | undefined): Promise<boolean> {
  return new Promise<unknown>(resolve => resolve(answer())).then(verdict => verdict === true, () => false);
}
