import { afterEach, beforeEach, describe, test } from 'vitest';
import { actions, assertions, given, query, runSiheom } from '@siheom/qwik';
import { keepTestPageLoaded } from '@unofficial-krds/test-contracts/siheom';
import Root from '../../src/root';

let restoreNavigation = () => {};
beforeEach(() => { restoreNavigation = keepTestPageLoaded(); });
afterEach(() => restoreNavigation());

describe('RadioGroup', () => {
  test.each(['처음 그렸을 때', '다시 그렸을 때', '또 다시 그렸을 때'])('누른 직후 방향키로 고르면 나중에 고른 항목이 남는다: %s', async () => {
    history.replaceState(null, '', '/fixtures/radio-group?case=outcome-03');
    await runSiheom(
      given.render(<Root />),
      assertions.textContent(query.status('Fixture health'), 'ready'),
      actions.type(query.radio('서울'), '{ArrowDown}'),
      assertions.checked(query.radio('부산')),
      actions.type(query.radio('부산'), '{ArrowDown}'),
      assertions.checked(query.radio('서울')),
    );
  });
});
