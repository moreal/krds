import { afterEach, expect, test } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { Image } from '../src/index';
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const cleanup: (() => void)[] = [];
afterEach(() => { for (const c of cleanup.splice(0)) c(); });
const undecodableDataUrl = 'data:image/gif;base64,AAAA';
const decodableDataUrl = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
test('Image returns to loading when src changes after a failed load', async () => {
  const host = document.createElement('div'); document.body.append(host); const root = createRoot(host);
  cleanup.push(() => { act(() => root.unmount()); host.remove(); });
  const render = (src: string) => act(async () => root.render(<Image src={src} alt="예제 그림" />));
  const note = () => host.querySelector('[data-krds-part="description"]');
  const img = () => host.querySelector('img')!;
  const state = () => img().getAttribute('data-krds-state');
  await render(undecodableDataUrl);
  await expect.poll(state).toBe('error');
  expect(note()?.textContent).toBe('이미지를 불러올 수 없습니다.');
  await render(decodableDataUrl);
  expect(note()).toBeNull(); expect(state()).toBe('');
  await expect.poll(state).toBe('loaded'); expect(note()).toBeNull();
});
test('Image rejects a meaningful image without alternative text and accepts a decorative one (KRDS component_04_08 L1067)', async () => {
  const mount = () => { const host = document.createElement('div'); document.body.append(host); const root = createRoot(host, { onUncaughtError: () => {} }); cleanup.push(() => { root.unmount(); host.remove(); }); return { host, root }; };
  for (const alt of ['', '   ']) {
    const { host, root } = mount();
    await expect(act(async () => root.render(<Image src={decodableDataUrl} alt={alt} />))).rejects.toBeInstanceOf(TypeError);
    expect(host.querySelector('img')).toBeNull();
  }
  const { host, root } = mount();
  await act(async () => root.render(<Image src={decodableDataUrl} alt="" decorative />));
  expect(host.querySelector('img')!.getAttribute('alt')).toBe('');
});
