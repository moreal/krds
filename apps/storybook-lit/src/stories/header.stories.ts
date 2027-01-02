import { LitElement, html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, type PageFrameOptions, registerKrdsElements } from '@unofficial-krds/lit';
import { LocalState } from '../support/local-state.js';
registerKrdsElements(customElements);
class HeaderStory extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new LocalState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'header')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        return html `<div lang=${this.local.language} @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;padding:1rem;overflow-wrap:anywhere">${pageFrame({
        governmentService: false, mainId: 'header-main-content',
        header: { ...s as PageFrameOptions['header'], search: { label: s.search?.label ?? '검색', onRequest: () => { this.local.result = '로컬 검색 요청'; this.requestUpdate(); } }, onMobileOpenChange: detail => this.local.accept('mobile-open-change', detail) },
      }, html`<div style="min-block-size:100vh"><h1>로컬 Header 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a></div>`)}
      <p role="status" aria-label="로컬 작업 결과">${this.local.result}</p>
    </div>`;
    }
}
if (!customElements.get('krds-header-story'))
    customElements.define('krds-header-story', HeaderStory);
const meta = { id: 'krds-header', title: 'KRDS/Header', render: (args: {
        recipe: FullCatalogStoryCase;
    }) => html `<krds-header-story .recipe=${args.recipe}></krds-header-story>` } satisfies Meta<{
    recipe: FullCatalogStoryCase;
}>;
export default meta;
export const HorizontalActions: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--horizontal-actions')! } };
export const VerticalActions: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--vertical-actions')! } };
export const FiveUtilities: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--five-utilities')! } };
export const MobileMenu: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--mobile-menu')! } };
export const StickyLongPage: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--sticky-long-page')! } };
export const TranslatedLongLabels: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-header--translated-long-labels')! } };
