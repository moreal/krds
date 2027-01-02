import { LitElement, html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, type PageFrameOptions, registerKrdsElements } from '@unofficial-krds/lit';
import { LocalState } from '../support/local-state.js';
registerKrdsElements(customElements);
class FooterStory extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new LocalState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'footer')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        const { institution, ...footer } = s;
        return html `<div lang=${this.local.language} data-krds-host="short-page" @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;min-block-size:100dvh;display:flex;flex-direction:column;padding:1rem;overflow-wrap:anywhere"><style>[data-krds-host="short-page"] > krds-footer { margin-block-start: auto; }</style>${institution ? html`<p data-krds-host="specimen-label">공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.</p>` : ''}${pageFrame({ ...(institution ? { governmentService: true, institution } : { governmentService: false }), header: { home: { href: '/local/home', label: '로컬 서비스 홈', logo: { src: '/local-assets/service-logo.svg', alt: '로컬 서비스' } }, utilityItems: [], mainNavigation: [{ id: 'guide', label: '안내', href: '/local/guide' }] }, footer: footer as PageFrameOptions['footer'] }, html`<h1>로컬 Footer 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a><p role="status" aria-label="로컬 작업 결과">${this.local.result}</p>`)}
      
    </div>`;
    }
}
if (!customElements.get('krds-footer-story'))
    customElements.define('krds-footer-story', FooterStory);
const meta = { id: 'krds-footer', title: 'KRDS/Footer', render: (args: {
        recipe: FullCatalogStoryCase;
    }) => html `<krds-footer-story .recipe=${args.recipe}></krds-footer-story>` } satisfies Meta<{
    recipe: FullCatalogStoryCase;
}>;
export default meta;
export const Default: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-footer--default')! } };
export const Narrow: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-footer--narrow')! } };
export const ShortPage: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-footer--short-page')! } };
export const CommercePolicy: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-footer--commerce-policy')! } };
export const NavigationMirror: StoryObj = { args: { recipe: fullCatalogStoryCases.find(story => story.id === 'krds-footer--navigation-mirror')! } };
