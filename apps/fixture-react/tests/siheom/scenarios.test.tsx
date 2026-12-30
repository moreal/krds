import { afterEach, beforeEach, describe, test } from 'vitest';
import { actions, assertions, createReactSiheom, given, query } from '@siheom/react';
import { keepTestPageLoaded, siheomScenarios } from '@unofficial-krds/test-contracts/siheom';
import { FixtureApp } from '../../src/FixtureApp';

const { runSiheom } = createReactSiheom();
let restoreNavigation = () => {};
beforeEach(() => { restoreNavigation = keepTestPageLoaded(); });
afterEach(() => restoreNavigation());

describe.each(siheomScenarios({ actions, assertions, query }))('$componentId/$caseId', ({ componentId, caseId, behavior, steps }) => {
  test(behavior, async () => {
    await runSiheom(
      given.render(<FixtureApp componentId={componentId} caseId={caseId} />),
      assertions.textContent(query.status('Fixture health'), 'ready'),
      ...steps,
    );
  });
});
