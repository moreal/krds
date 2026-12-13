import { afterEach, expect, test, vi } from 'vitest';
import { mount, unmount, tick } from 'svelte';
import { BackButton } from '../src/lib/index';
const cleanup: (() => unknown)[] = [];
afterEach(async () => { for (const callback of cleanup.splice(0)) await callback(); });
const settle = () => new Promise(resolve => setTimeout(resolve, 25));
const answers: (() => unknown)[] = [() => Promise.reject(new Error('host failed')), () => { throw new Error('host failed'); }, () => false, () => 'yes', () => Promise.resolve(true)];

test('BackButton navigates only when the host confirmation answers true', async () => {
  let call = 0; const onBackRequest = vi.fn(), host = document.createElement('div'); document.body.append(host);
  const app = mount(BackButton, { target: host, props: { canGoBack: true, dirty: true, requestConfirmation: () => answers[call++]() as boolean | Promise<boolean>, onBackRequest } });
  cleanup.push(async () => { await unmount(app); host.remove(); }); await tick();
  const button = host.querySelector('button')!;
  for (let attempt = 1; attempt < answers.length; attempt++) {
    button.click(); await settle();
    expect(onBackRequest, `answer ${attempt} keeps the page`).not.toHaveBeenCalled();
  }
  button.click(); await settle();
  expect(onBackRequest.mock.calls).toEqual([[{ reason: 'confirmed' }]]);
});
