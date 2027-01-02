import { LitElement, html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, type PageFrameOptions, registerKrdsElements } from '@unofficial-krds/lit';
import { LocalState } from '../support/local-state.js';
registerKrdsElements(customElements);
class SkipLinkStory extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new LocalState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'skip-link')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        const [main, ...extraSkipLinks] = s.links;
        return html `<div lang=${this.local.language} @configuration-error=${(event: CustomEvent) => { this.local.result = event.detail.message; this.requestUpdate(); }} @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;padding:1rem;overflow-wrap:anywhere">${pageFrame({
        governmentService: false, header: { home: { href: '/local/home', label: '로컬 서비스 홈', logo: { src: '/local-assets/service-logo.svg', alt: '로컬 서비스' } }, utilityItems: [], mainNavigation: [{ id: 'guide', label: '안내', href: '/local/guide' }] }, mainId: this.local.host.removeTarget ? 'page-main' : main.targetId, skipTargetId: main.targetId,
        skipLinkLabel: main.label, skipLinkVisibility: s.visibility, extraSkipLinks: extraSkipLinks as PageFrameOptions['extraSkipLinks'],
      }, html`<h1>로컬 SkipLink 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a>${extraSkipLinks.map((link: any) => html`<section id=${link.targetId} tabindex="-1"><h2>${link.label}</h2></section>`)}`)}
      <p role="status" aria-label="로컬 작업 결과">${this.local.result}</p>
    </div>`;
    }
}
if (!customElements.get('krds-skip-link-story'))
    customElements.define('krds-skip-link-story', SkipLinkStory);
const meta = { id: 'krds-skip-link', title: 'KRDS/SkipLink', render: (args: {
        recipe: FullCatalogStoryCase;
    }) => html `<krds-skip-link-story .recipe=${args.recipe}></krds-skip-link-story>` } satisfies Meta<{
    recipe: FullCatalogStoryCase;
}>;
export default meta;
export const Visible: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-skip-link--visible')! } };
export const FocusRevealed: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-skip-link--focus-revealed')! } };
export const ThreeTargets: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-skip-link--three-targets')! } };
export const StickyPage: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-skip-link--sticky-page')! } };
export const ShadowTarget: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-skip-link--shadow-target')! } };
