/**
 * Runs `action` and returns its result. Solid 2 reports an error that no boundary catches to the window
 * (`reportError`) and also rethrows it. When `action` throws, that thrown error is the caller's to assert,
 * so its duplicate window report is consumed here; every other reported error is reported again afterwards.
 */
export function withThrownErrorsHandled<T>(action: () => T): T {
  const reported: unknown[] = [];
  const capture = (event: ErrorEvent) => { reported.push(event.error); };
  window.addEventListener('error', capture);
  let thrown: unknown;
  try {
    return action();
  } catch (error) {
    thrown = error;
    throw error;
  } finally {
    window.removeEventListener('error', capture);
    for (const error of reported) if (error !== thrown) reportError(error);
  }
}
