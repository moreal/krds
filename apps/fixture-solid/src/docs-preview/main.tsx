import { render } from '@solidjs/web';
import { onSettled } from 'solid-js';
import '@unofficial-krds/styles/reset.css';
import '@unofficial-krds/styles/fonts.css';
import '@unofficial-krds/styles/base.css';
import '@unofficial-krds/styles/all.css';
import '../../../../tools/docs-previews/preview.css';
import { createPreviewHost } from '../../../../tools/docs-previews/host';
import { examples, SecondaryButtonExample } from './examples';
import { propExamples } from './prop-examples';

const root = document.getElementById('preview-root')!;
const query = new URLSearchParams(location.search);
const component = query.get('component');
const example = query.get('example');
const host = createPreviewHost({ framework: 'solid', root });
const Example = component === 'button' && example === 'secondary' ? SecondaryButtonExample
  : example === 'default' ? examples[component as keyof typeof examples]
  : propExamples[`${component}/${example}` as keyof typeof propExamples];
if (!host || !Example) {
  root.textContent = '지원하지 않는 예제입니다.';
  host?.error('Unknown SolidJS example');
} else {
  const dispose = render(() => {
    onSettled(() => { host.ready(); });
    return <Example />;
  }, root);
  window.addEventListener('pagehide', () => { dispose(); host.dispose(); }, { once: true });
}
