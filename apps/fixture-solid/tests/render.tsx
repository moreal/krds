import { render as mount, type JSX } from '@solidjs/web';
import { getQueriesForElement } from '@testing-library/dom';

/**
 * Native Solid 2 mount for behavioral tests in Vitest browser mode.
 * Stable @solidjs/testing-library and @siheom/solid only support Solid 1, so tests mount with
 * @solidjs/web directly and query with @testing-library/dom bound to document.body, as Testing Library's render did.
 */
const mounted = new Set<{ dispose: () => void; container: HTMLElement; owned: boolean }>();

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

export function render(ui: () => JSX.Element, options: { container?: HTMLElement } = {}) {
  const container = options.container ?? document.body.appendChild(document.createElement('div'));
  let dispose: () => void;
  try {
    dispose = withThrownErrorsHandled(() => mount(ui, container));
  } catch (error) {
    if (!options.container) container.remove();
    throw error;
  }
  const entry = { dispose, container, owned: !options.container };
  mounted.add(entry);
  const unmount = () => {
    if (!mounted.delete(entry)) return;
    entry.dispose();
    if (entry.owned) container.remove();
  };
  return { container, baseElement: document.body, unmount, ...getQueriesForElement(document.body) };
}

/** Disposes every mount in reverse order, as Testing Library's cleanup did. */
export function cleanup() {
  for (const entry of [...mounted].reverse()) {
    mounted.delete(entry);
    entry.dispose();
    if (entry.owned) entry.container.remove();
  }
}
