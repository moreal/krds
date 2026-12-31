import '@unofficial-krds/styles/reset.css';
import '@unofficial-krds/styles/fonts.css';
import '@unofficial-krds/styles/base.css';
import '@unofficial-krds/styles/all.css';
import '../../../../tools/docs-previews/preview.css';
import { render, type LitElement } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit';
import { createPreviewHost } from '../../../../tools/docs-previews/host';
import { examples, SecondaryButtonExample } from './examples';
import { propExamples } from './prop-examples';

const root = document.getElementById('preview-root')!;
const params = new URLSearchParams(location.search);
const componentId = params.get('component') ?? '';
const exampleId = params.get('example');
const host = createPreviewHost({ framework: 'lit', root });
const propExample = propExamples[`${componentId}/${exampleId}` as keyof typeof propExamples];
const Example = componentId === 'button' && exampleId === 'secondary' ? SecondaryButtonExample
  : exampleId === 'default' && Object.hasOwn(examples, componentId) ? examples[componentId as keyof typeof examples] : undefined;
if (host && propExample) {
  render(propExample(), root);
  await Promise.all([...root.querySelectorAll<LitElement>('*')].map(element => element.updateComplete));
  host.ready();
  window.addEventListener('pagehide', () => { render(null, root); host.dispose(); }, { once: true });
} else if (!host || !Example) {
  root.textContent = '지원하지 않는 예제입니다.';
  host?.error('Unknown Lit example');
} else {
  registerKrdsElements(customElements);
  customElements.define(`docs-${componentId}-example`, Example);
  const example = new Example();
  root.append(example);
  await example.updateComplete;
  host.ready();
  window.addEventListener('pagehide', () => { example.remove(); host.dispose(); }, { once: true });
}
