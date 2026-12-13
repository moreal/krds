import { afterEach, expect, test, vi } from 'vitest';
import { createApp, h } from 'vue';
import { BackButton } from '../src/index';
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
const settle = () => new Promise(resolve => setTimeout(resolve, 25));
const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];

test('BackButton navigates only when the host confirmation answers true', async () => {
  let call = 0; const onBackRequest = vi.fn(), host = document.createElement('div'); document.body.append(host);
  const app = createApp({ render: () => h(BackButton, { canGoBack: true, dirty: true, requestConfirmation: () => answers[call++]() as boolean | Promise<boolean>, onBackRequest }) }); app.mount(host);
  cleanup.push(() => { app.unmount(); host.remove(); }); await settle();
  const button = host.querySelector('button')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    button.click(); await settle();
    expect(onBackRequest, `answer ${attempt} keeps the page`).not.toHaveBeenCalled();
  }
  button.click(); await settle();
  expect(onBackRequest.mock.calls).toEqual([[{ reason: 'confirmed' }]]);
});
