import { renderToString } from '@builder.io/qwik/server';
import { manifest } from '@qwik-client-manifest';
import { DateModeChange } from './examples';

const changes = { 'single-to-range': [{ mode: 'single' }, { mode: 'range' }], 'uncontrolled-to-controlled': [{}, { value: '2024-02-10' }], 'controlled-to-uncontrolled': [{ value: '2024-02-10' }, {}] } as const;
export function render(id: string) {
  const [name, change] = id.split('.') as ['Calendar' | 'DateInput', keyof typeof changes];
  const [before, after] = changes[change];
  return renderToString(<><head><meta charSet="utf-8"/><title>{`Qwik ${id}`}</title></head><body><DateModeChange name={name} before={before} after={after}/></body></>, { manifest, base: '/build/', containerTagName: 'html', containerAttributes: { lang: 'ko' } });
}
