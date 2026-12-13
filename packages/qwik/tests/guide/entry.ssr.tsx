import { renderToString } from '@builder.io/qwik/server';
import { manifest } from '@qwik-client-manifest';
import { FooterGuide, HelpPanelGuide, PaginationGuide, ResizeGuide, StepIndicatorGuide, StructuredListHighlightGuide } from './examples';

const fixtures = { footer: FooterGuide, 'help-panel': HelpPanelGuide, pagination: PaginationGuide, resize: ResizeGuide, 'step-indicator': StepIndicatorGuide, 'structured-list-highlight': StructuredListHighlightGuide };
export function render(id: keyof typeof fixtures) {
  const Fixture = fixtures[id];
  return renderToString(<><head><meta charSet="utf-8"/><title>{`Qwik guide ${id}`}</title></head><body><Fixture/></body></>, { manifest, base: '/build/', containerTagName: 'html', containerAttributes: { lang: 'ko' } });
}
