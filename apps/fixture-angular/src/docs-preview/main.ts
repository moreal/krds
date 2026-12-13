import { bootstrapApplication } from '@angular/platform-browser';
import { PreviewApplication, selectedExample } from './app';
import { createPreviewHost } from '../../../../tools/docs-previews/host';

const root = document.querySelector<HTMLElement>('docs-preview')!;
const host = createPreviewHost({ framework: 'angular', root });
if (!host || !selectedExample()) {
  root.textContent = '지원하지 않는 예제입니다.';
  host?.error('Unknown Angular component or example');
} else {
  bootstrapApplication(PreviewApplication)
    .then(app => {
      host.ready();
      window.addEventListener('pagehide', () => { app.destroy(); host.dispose(); }, { once: true });
    })
    .catch(error => host.error(String(error)));
}
