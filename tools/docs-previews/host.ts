import { parsePreviewInit, parsePreviewMessage, type FrameworkId, type PreviewIdentity, type PreviewMessage } from './protocol';
const viewportEdgeTolerancePx = 1;
const maxScannedElements = 2000;
const minimumBottomSpacingPx = 16;
const localLinkPrefix = '#local-';
export type PreviewHost = { identity: PreviewIdentity; ready(): void; error(message: string): void; dispose(): void };
/** Native renderers own mount/dispose. This helper only owns frame transport, the destination notice for `#local-` links and its final exit control. Returns null for an invalid identity. */
export function createPreviewHost(options: { framework: FrameworkId; root: HTMLElement; componentId?: string; exampleId?: string }): PreviewHost | null {
 const query = new URLSearchParams(window.location.search);
 const componentId = options.componentId ?? query.get('component') ?? '';
 const exampleId = options.exampleId ?? query.get('example') ?? '';
 const token = query.get('token') ?? '';
 const candidate = { version: 1 as const, framework: options.framework, componentId, exampleId, token };
 const embedded = window.parent !== window;
 if (!/^[a-z][a-z0-9-]*$/.test(componentId) || componentId === 'splash-screen' || !/^[a-z][a-z0-9-]*$/.test(exampleId) || (embedded && !parsePreviewMessage({ ...candidate, type: 'ready' }))) return null;
 const identity: PreviewIdentity = candidate;
 let disposed = false;
 let scheduled = 0;
 let sessionMaxHeight = 0;
 let observer: ResizeObserver;
 let mutations: MutationObserver | undefined;
 const send = (message: PreviewMessage) => { if (!disposed && embedded) window.parent.postMessage(message, window.location.origin); };
 const measure = () => {
  scheduled = 0;
  if (disposed) return;
  exitRow.style.paddingBlockEnd = `${tabBarHeight()}px`;
  const rect = options.root.getBoundingClientRect();
  const spacing = pageBottomSpacing();
  const flowBottom = Math.max(rect.height, options.root.scrollHeight) + Math.max(0, rect.top);
  sessionMaxHeight = Math.max(sessionMaxHeight, Math.ceil(Math.max(flowBottom, overlayBottom()) + spacing));
  send({ ...identity, type: 'size', height: sessionMaxHeight });
 };
 const overlayScanScope = (): ParentNode | null => {
  const body = document.body as ParentNode | null;
  if (body && typeof body.querySelectorAll === 'function') return body;
  return typeof options.root.querySelectorAll === 'function' ? options.root : null;
 };
 const observedOverlays = new Set<Element>();
 const watchOverlay = (element: Element) => { if (!observedOverlays.has(element)) { observedOverlays.add(element); observer.observe(element); } };
 const anchoredToViewportBottom = (box: DOMRect) => Math.abs(box.bottom - window.innerHeight) <= viewportEdgeTolerancePx;
 const fixedOverlayBottom = (element: HTMLElement, box: DOMRect) => anchoredToViewportBottom(box) ? 0 : box.top + Math.max(element.scrollHeight || 0, element.offsetHeight || 0);
 const absoluteOverlayBottom = (box: DOMRect) => box.bottom + (window.scrollY || 0);
 const overlayBottom = () => {
  const scope = overlayScanScope();
  if (!scope || typeof getComputedStyle !== 'function') return 0;
  let bottom = 0;
  for (const element of Array.from(scope.querySelectorAll('*')).slice(0, maxScannedElements)) {
   const style = getComputedStyle(element);
   if (style.position !== 'fixed' && style.position !== 'absolute') continue;
   watchOverlay(element);
   if (style.display === 'none' || style.visibility === 'hidden') continue;
   const box = element.getBoundingClientRect();
   if (!(box.width > 0 && box.height > 0)) continue;
   bottom = Math.max(bottom, style.position === 'fixed' ? fixedOverlayBottom(element as HTMLElement, box) : absoluteOverlayBottom(box));
  }
  return bottom;
 };
 // The host pads its content by the fixed tab bar's height (specs/components/tab-bar.md#responsive-mobile-requirements).
 const tabBarHeight = () => {
  const scope = overlayScanScope();
  if (!scope) return 0;
  const scopes: ParentNode[] = [scope];
  let height = 0;
  for (let index = 0; index < scopes.length; index++) for (const element of Array.from(scopes[index].querySelectorAll('*')).slice(0, maxScannedElements)) {
   if (element.shadowRoot) scopes.push(element.shadowRoot);
   const data = (element as HTMLElement).dataset;
   if (data?.krdsComponent === 'tab-bar' && data.krdsPart === 'root') { watchOverlay(element); height = Math.max(height, Math.ceil(element.getBoundingClientRect().height)); }
  }
  return height;
 };
 const pageBottomSpacing = () => {
  const elements = [document.documentElement, document.body];
  const total = elements.reduce((sum, element) => {
   if (!element || typeof getComputedStyle !== 'function') return sum;
   const style = getComputedStyle(element);
   return sum + (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.marginBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0);
  }, 0);
  return Math.max(minimumBottomSpacingPx, total);
 };
 const schedule = () => { if (!scheduled && !disposed) scheduled = window.requestAnimationFrame(measure); };
 const exitRow = document.createElement('div');
 exitRow.dataset.previewReturnRow = ''; exitRow.style.marginBlockStart = '16px';
 const exit = document.createElement('button');
 exit.type = 'button'; exit.dataset.previewReturn = '';
 exit.dataset.krdsComponent = 'button'; exit.dataset.krdsPart = 'root';
 exit.dataset.krdsVariant = 'tertiary'; exit.dataset.krdsSize = 'small';
 const exitLabel = document.createElement('span');
 exitLabel.dataset.krdsComponent = 'button'; exitLabel.dataset.krdsPart = 'label';
 exitLabel.textContent = '문서로 돌아가기'; exit.append(exitLabel); exitRow.append(exit);
 exit.addEventListener('click', () => {
  if (embedded) send({ ...identity, type: 'return-focus' });
  // Docs routes are emitted as components/<id>.html (astro build.format 'preserve'); a trailing slash 404s on Pages.
  else window.location.assign(`/krds/components/${componentId}.html`);
 });
 let destination: HTMLElement | undefined;
 const showDestination = () => {
  const { hash } = window.location;
  if (!hash?.startsWith(localLinkPrefix)) { destination?.remove(); destination = undefined; return; }
  if (!destination) {
   destination = document.createElement('p');
   destination.setAttribute('role', 'status');
   destination.dataset.previewDestination = '';
   exitRow.before(destination);
  }
  destination.textContent = `로컬 예제 목적지: ${decodeURIComponent(hash.slice(localLinkPrefix.length))}`;
 };
 window.addEventListener('hashchange', showDestination);
 const onMessage = (event: MessageEvent) => {
  if (disposed || event.origin !== window.location.origin || event.source !== window.parent) return;
  const init = parsePreviewInit(event.data);
  if (!init || (['version','framework','componentId','exampleId','token'] as const).some(key => init[key] !== identity[key])) return;
  sessionMaxHeight = 0;
  document.documentElement.dataset.previewColorMode = init.presentation.colorMode;
  document.documentElement.dataset.previewReducedMotion = String(init.presentation.reducedMotion);
  schedule();
 };
 window.addEventListener('message', onMessage);
 observer = new ResizeObserver(schedule);
 observer.observe(options.root);
 // Overlays appearing outside the root's box do not trigger its ResizeObserver.
 if (typeof MutationObserver === 'function') {
  mutations = new MutationObserver(schedule);
  mutations.observe(typeof document.body?.querySelectorAll === 'function' ? document.body : options.root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open', 'aria-expanded', 'data-krds-state'] });
 }
 const onLoad = () => schedule();
 options.root.addEventListener('load', onLoad, true);
 return {
  identity,
  ready() {
   if (disposed) return;
   sessionMaxHeight = 0;
   options.root.append(exitRow);
   showDestination();
   // Web fonts change line boxes after first paint.
   const announce = () => { if (disposed) return; send({ ...identity, type: 'ready' }); schedule(); };
   const fonts = document.fonts?.ready;
   if (fonts) fonts.then(announce, announce); else announce();
  },
  error(message: string) { send({ ...identity, type: 'error', message: message.slice(0, 2000) }); },
  dispose() { if (disposed) return; disposed = true; observer.disconnect(); mutations?.disconnect(); observedOverlays.clear(); window.removeEventListener('message', onMessage); window.removeEventListener('hashchange', showDestination); options.root.removeEventListener('load', onLoad, true); if (scheduled) window.cancelAnimationFrame(scheduled); destination?.remove(); exitRow.remove(); },
 };
}
