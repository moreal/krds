import { LitElement, html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, type PageFrameOptions, registerKrdsElements } from '@unofficial-krds/lit';
import { LocalState } from '../support/local-state.js';
registerKrdsElements(customElements);
class IdentifierStory extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new LocalState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'identifier')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        return html `<div lang=${this.local.language} @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;padding:1rem;overflow-wrap:anywhere"><p data-krds-host="specimen-label">공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.</p>${pageFrame({
        governmentService: true, institution: s as NonNullable<PageFrameOptions['institution']>, header: { home: { href: '/local/home', label: '로컬 서비스 홈', logo: { src: '/local-assets/service-logo.svg', alt: '로컬 서비스' } }, utilityItems: [], mainNavigation: [{ id: 'guide', label: '안내', href: '/local/guide' }] },
        footer: { serviceLogo: { src: '/local-assets/service-logo.svg', alt: '독립 로컬 서비스' }, privacyPolicy: { href: '/local/privacy' }, contacts: [], utilityLinks: [], policyLinks: [], copyrightText: '로컬 예제' },
      }, html`<h1>로컬 Identifier 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a>`)}
      <p role="status" aria-label="로컬 작업 결과">${this.local.result}</p>
    </div>`;
    }
}
if (!customElements.get('krds-identifier-story'))
    customElements.define('krds-identifier-story', IdentifierStory);
const meta = { id: 'krds-identifier', title: 'KRDS/Identifier', render: (args: {
        recipe: FullCatalogStoryCase;
    }) => html `<krds-identifier-story .recipe=${args.recipe}></krds-identifier-story>` } satisfies Meta<{
    recipe: FullCatalogStoryCase;
}>;
export default meta;
export const Light: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-identifier--light')! } };
export const Dark: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-identifier--dark')! } };
export const FooterPlacement: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-identifier--footer-placement')! } };
