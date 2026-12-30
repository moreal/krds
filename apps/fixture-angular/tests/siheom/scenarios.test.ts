import { afterEach, beforeEach, describe, test } from 'vitest';
import { actions, assertions, given, query, runSiheom } from '@siheom/angular';
import { keepTestPageLoaded, siheomScenarios } from '@unofficial-krds/test-contracts/siheom';
import { FixtureApplication } from '../../src/fixture-app';

let restoreNavigation = () => {};
beforeEach(() => { restoreNavigation = keepTestPageLoaded(); });
afterEach(() => restoreNavigation());

describe.each(siheomScenarios({ actions, assertions, query }))('$componentId/$caseId', ({ componentId, caseId, behavior, steps }) => {
  test(behavior, async () => {
    history.replaceState(null, '', `/fixtures/${componentId}?case=${caseId}`);
    await runSiheom(
      given.render(FixtureApplication),
      assertions.textContent(query.status('Fixture health'), 'ready'),
      ...steps,
    );
  });
});
