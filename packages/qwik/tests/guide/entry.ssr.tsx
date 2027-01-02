import { renderToString } from '@builder.io/qwik/server';
import { manifest } from '@qwik-client-manifest';
import { FooterGuide, HelpPanelGuide, PaginationGuide, PaginationGuideExample, ResizeGuide, StepIndicatorGuide, StepIndicatorRequestGuide, StructuredListHighlightGuide, TooltipTouchToggleGuide } from './examples';

const fixtures = { footer: FooterGuide, 'help-panel': HelpPanelGuide, pagination: PaginationGuide, 'pagination-example': PaginationGuideExample, resize: ResizeGuide, 'step-indicator': StepIndicatorGuide, 'step-indicator-request': StepIndicatorRequestGuide, 'structured-list-highlight': StructuredListHighlightGuide, 'tooltip-touch-toggle': TooltipTouchToggleGuide };
export function render(id: keyof typeof fixtures) {
  const Fixture = fixtures[id];
  return renderToString(<><head><meta charSet="utf-8"/><title>{`Qwik guide ${id}`}</title></head><body><Fixture/></body></>, { manifest, base: '/build/', containerTagName: 'html', containerAttributes: { lang: 'ko' } });
}
