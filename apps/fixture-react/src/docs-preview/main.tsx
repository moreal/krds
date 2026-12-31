import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '@unofficial-krds/styles/reset.css';
import '@unofficial-krds/styles/fonts.css';
import '@unofficial-krds/styles/base.css';
import '@unofficial-krds/styles/all.css';
import '../../../../tools/docs-previews/preview.css';
import { createPreviewHost, type PreviewHost } from '../../../../tools/docs-previews/host';
import { examples, SecondaryButtonExample } from './examples';
import { propExamples } from './prop-examples';

const root = document.getElementById('preview-root')!;
const params = new URLSearchParams(location.search);
const componentId = params.get('component');
const exampleId = params.get('example');
const Example = componentId === 'button' && exampleId === 'secondary' ? SecondaryButtonExample
  : exampleId === 'default' && componentId && Object.hasOwn(examples, componentId) ? examples[componentId as keyof typeof examples]
  : propExamples[`${componentId}/${exampleId}` as keyof typeof propExamples];
const host = createPreviewHost({ framework: 'react', root });
function App({ host }: { host: PreviewHost }) {
  useEffect(() => { host.ready(); return () => host.dispose(); }, []);
  return Example ? <Example /> : <p role="alert">지원하지 않는 예제입니다.</p>;
}
if (!host || !Example) {
  root.textContent = '지원하지 않는 예제입니다.';
  host?.error('Unknown React component or example');
} else createRoot(root).render(<App host={host} />);
