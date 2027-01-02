import { LitElement, html } from 'lit';
import { fullCatalogStoryCases, type FullCatalogStoryCase } from '@unofficial-krds/test-contracts';
import { pageFrame, type PageFrameOptions, registerKrdsElements } from '@unofficial-krds/lit';
import { FixtureState } from '../support/fixture-state.js';
registerKrdsElements(customElements);
class FooterFixture extends LitElement {
    static override properties = { recipe: { attribute: false } };
    declare recipe: FullCatalogStoryCase;
    readonly local = new FixtureState(this);
    constructor() { super(); this.recipe = fullCatalogStoryCases.find(story => story.componentId === 'footer')!; }
    override createRenderRoot() { return this; }
    override render() {
        this.local.configure(this.recipe);
        const s = this.local.state;
        if (this.local.host.mounted === false || this.local.host.routeChange === true)
            return html `<main><p role="status" aria-label="Fixture health">ready</p><button data-krds-host="outside-action" id="route-fallback" type="button">다른 작업</button></main>`;
        const { institution, ...footer } = s;
        return html `<div lang=${this.local.language} data-krds-host="short-page" @click=${(event: MouseEvent) => this.local.localLink(event)} style="max-inline-size:64rem;margin:auto;min-block-size:100dvh;display:flex;flex-direction:column;padding:1rem;overflow-wrap:anywhere"><style>[data-krds-host="short-page"] > krds-footer { margin-block-start: auto; }</style>${institution ? html`<p data-krds-host="specimen-label">공식 정부서비스를 가정한 배너 UI 예시입니다. 실제 공식 정부서비스가 아닙니다.</p>` : ''}${pageFrame({ ...(institution ? { governmentService: true, institution } : { governmentService: false }), header: { home: { href: '/local/home', label: '로컬 서비스 홈', logo: { src: '/local-assets/service-logo.svg', alt: '로컬 서비스' } }, utilityItems: [], mainNavigation: [{ id: 'guide', label: '안내', href: '/local/guide' }] }, footer: footer as PageFrameOptions['footer'] }, html`<h1>로컬 Footer 예제</h1><p>비공식 독립 로컬 예제</p><h2>신청 안내</h2><a href="/local/application">신청 안내 보기</a>${this.local.configurationError ? html`<p data-krds-host="configuration-error" role="alert">${this.local.configurationError}</p>` : ''}<button data-krds-host="outside-action" type="button">다른 작업</button><p role="status" data-krds-host="result" aria-label="로컬 작업 결과">${this.local.result}</p>`)}
      <p role="status" aria-label="Fixture health">ready</p>
    </div>`;
    }
}
if (!customElements.get('krds-footer-fixture'))
    customElements.define('krds-footer-fixture', FooterFixture);
