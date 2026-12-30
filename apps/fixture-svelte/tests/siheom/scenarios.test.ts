import { afterEach, beforeEach, describe, test } from 'vitest';
import { actions, assertions, given, query, runSiheom } from '@siheom/svelte';
import { keepTestPageLoaded, siheomScenarios } from '@unofficial-krds/test-contracts/siheom';
import App from '../../src/App.svelte';

let restoreNavigation = () => {};
beforeEach(() => { restoreNavigation = keepTestPageLoaded(); });
afterEach(() => restoreNavigation());

describe.each(siheomScenarios({ actions, assertions, query }))('$componentId/$caseId', ({ componentId, caseId, behavior, steps }) => {
  test(behavior, async () => {
    history.replaceState(null, '', `/fixtures/${componentId}?case=${caseId}`);
    await runSiheom(
      given.render(App),
      assertions.textContent(query.status('Fixture health'), 'ready'),
      ...steps,
    );
  });
});
