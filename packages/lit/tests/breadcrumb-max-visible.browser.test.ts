import { afterEach, expect, test } from 'vitest';
import { registerKrdsElements } from '../src/index';
registerKrdsElements(customElements);
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
type Host = HTMLElement & { updateComplete: Promise<unknown> };
const items = ['민원', '증명서', '주민등록', '등본'].map((label, index) => ({ id: `level-${index}`, label, href: `/level-${index}` }));
async function trail(maxVisible: number, length: number) {
  const host = document.createElement('krds-breadcrumb') as Host;
  Object.assign(host, { home: { label: '홈', href: '/' }, items: items.slice(0, length), maxVisible });
  document.body.append(host); await host.updateComplete; cleanup.push(() => host.remove());
  return [...host.shadowRoot!.querySelectorAll('[data-krds-part="home"], [data-krds-part="link"], [data-krds-part="ellipsis"]')]
    .map(part => part.getAttribute('aria-label') ?? part.textContent);
}
test('maxVisible counts the home and the parent pages that stay visible', async () => {
  expect(await trail(3, 3)).toEqual(['홈', '생략된 경로: 민원', '증명서', '주민등록']);
  expect(await trail(4, 4)).toEqual(['홈', '생략된 경로: 민원', '증명서', '주민등록', '등본']);
  expect(await trail(2, 3)).toEqual(['홈', '생략된 경로: 민원, 증명서', '주민등록']);
  expect(await trail(4, 3)).toEqual(['홈', '민원', '증명서', '주민등록']);
});
