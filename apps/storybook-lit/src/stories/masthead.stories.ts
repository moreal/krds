import { LitElement, html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, registerKrdsElements } from '@unofficial-krds/lit';
import { LocalState } from '../support/local-state.js';
registerKrdsElements(customElements);
class MastheadStory extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new LocalState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'masthead')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        return html `<div lang=${this.local.language} @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;padding:1rem;overflow-wrap:anywhere">${this.local.host.specimenLabel ? html`<p data-krds-host="specimen-label">${this.local.host.specimenLabel}</p>` : ''}${pageFrame({ governmentService: s.governmentService, mainId: 'masthead-main', header: { home: { href: '/local/home', label: '로컬 서비스 홈', logo: { src: '/local-assets/service-logo.svg', alt: '로컬 서비스' } }, utilityItems: [], mainNavigation: [{ id: 'guide', label: '안내', href: '/local/guide' }] } }, html`<h1>로컬 Masthead 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a>`)}
      <p role="status" aria-label="로컬 작업 결과">${this.local.result}</p>
    </div>`;
    }
}
if (!customElements.get('krds-masthead-story'))
    customElements.define('krds-masthead-story', MastheadStory);
const meta = { id: 'krds-masthead', title: 'KRDS/Masthead', render: (args: {
        recipe: FullCatalogStoryCase;
    }) => html `<krds-masthead-story .recipe=${args.recipe}></krds-masthead-story>` } satisfies Meta<{
    recipe: FullCatalogStoryCase;
}>;
export default meta;
export const DefaultSpecimen: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-masthead--default-specimen')! } };
export const NarrowZoom: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-masthead--narrow-zoom')! } };
export const PageOrder: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-masthead--page-order')! } };
