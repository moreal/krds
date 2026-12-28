import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import type { HelpTopic } from '@unofficial-krds/contracts';
import { KrdsElement, ValueState, unique } from '../base.js';
import { target } from '../catalog-support.js';
import { SurfaceController } from '../../controllers/surface-controller.js';
export class HelpPanel extends KrdsElement {
    static override properties = { open: { type: Boolean }, defaultOpen: { type: Boolean, attribute: 'default-open' }, topics: { attribute: false }, selectedTopicId: { attribute: false }, defaultSelectedTopicId: { attribute: false }, mode: { type: String }, fallbackFocusId: { type: String, attribute: 'fallback-focus-id' }, hideTopicTriggers: { type: Boolean, attribute: 'hide-topic-triggers' }, narrow: { state: true } };
    declare open: boolean | undefined;
    declare defaultOpen: boolean | undefined;
    declare topics: readonly HelpTopic[];
    declare selectedTopicId: string | null | undefined;
    declare defaultSelectedTopicId: string | null | undefined;
    declare mode: 'help' | 'tutorial';
    declare fallbackFocusId: string;
    declare hideTopicTriggers: boolean;
    declare private narrow: boolean;
    private state = new ValueState<boolean>();
    private topicState = new ValueState<string | null>();
    private media?: MediaQueryList;
    private focusPanel = false;
    readonly surface = new SurfaceController(this, { open: () => this.committedOpen, modal: () => this.narrow, onClose: () => this.show(false), preferredReturn: () => this.renderRoot.querySelector('[part="opener"]'), fallback: () => target(this, this.fallbackFocusId), surface: () => this.renderRoot.querySelector('[part="root"]') });
    constructor() { super(); this.topics = []; this.mode = 'help'; this.fallbackFocusId = ''; this.hideTopicTriggers = false; this.narrow = false; }
    get committedOpen() { return this.state.read(this.open, this.defaultOpen, () => true); }
    get committedTopic() { const id = this.topicState.read(this.selectedTopicId, this.defaultSelectedTopicId, () => null); if (id !== null && !this.topics.some(topic => topic.id === id))
        throw new TypeError('Unknown help topic'); return id; }
    private resize = () => { this.narrow = this.media?.matches ?? false; };
    override connectedCallback() { super.connectedCallback(); this.media = this.ownerDocument.defaultView!.matchMedia('(max-width: 47.99rem)'); this.resize(); this.media.addEventListener('change', this.resize); }
    override disconnectedCallback() { this.media?.removeEventListener('change', this.resize); super.disconnectedCallback(); }
    show(open: boolean) { if (open === this.committedOpen)
        return; this.state.set(open); this.emit('open-change', { open }); this.requestUpdate(); }
    selectTopic(id: string) { if (!this.topics.some(topic => topic.id === id))
        throw new TypeError('Unknown help topic'); if (id !== this.committedTopic) {
        this.topicState.set(id);
        this.emit('topic-change', { id });
    } this.focusPanel = true; this.show(true); this.requestUpdate(); }
    private clearTopic() { if (this.committedTopic === null) return; this.topicState.set(null); this.emit('topic-change', { id: null }); this.focusPanel = true; this.requestUpdate(); }
    override updated() { if (this.focusPanel && this.committedOpen)
        this.renderRoot.querySelector<HTMLElement>('[part="root"]')?.focus(); this.focusPanel = false; }
    override render() { unique(this.topics.map(topic => topic.id)); if (!['help', 'tutorial'].includes(this.mode))
        throw new TypeError('Invalid help mode'); const selected = this.topics.find(topic => topic.id === this.committedTopic); const state = `${this.committedOpen ? 'open' : 'closed'}${this.narrow ? ' modal' : ''}`;
        const content = html`<div data-krds-component="help-panel" data-krds-part="header" data-krds-state="" part="header"><h2 id="help-title" data-krds-component="help-panel" data-krds-part="title" data-krds-state="" part="title">${this.mode === 'tutorial' ? '따라하기' : '도움말'}</h2><button data-krds-component="help-panel" data-krds-part="close" data-krds-state="" part="close" type="button" @click=${() => this.show(false)}>도움말 접어두기</button></div><div data-krds-component="help-panel" data-krds-part="body" data-krds-state="" part="body">${selected ? html `<article><h3>${selected.title}</h3><p>${selected.content}</p><ul data-krds-component="help-panel" data-krds-part="related" data-krds-state="" part="related">${selected.relatedLinks.map(link => html `<li><a href=${link.href} target="_blank" rel="noopener noreferrer">${link.label} (새 창 열림)</a></li>`)}</ul><button type="button" @click=${() => this.clearTopic()}>이전으로 돌아가기</button></article>` : html `<ul>${this.topics.map(topic => html `<li><button type="button" @click=${() => this.selectTopic(topic.id)}>${topic.title}</button></li>`)}</ul>`}<slot></slot></div>`;
        const panel = this.narrow
            ? html`<dialog data-krds-component="help-panel" data-krds-part="root" data-krds-state=${state} part="root" data-krds-layout="narrow-modal" data-krds-mode=${this.mode} id="help-panel" aria-labelledby="help-title" tabindex="-1">${content}</dialog>`
            : html`<aside data-krds-component="help-panel" data-krds-part="root" data-krds-state=${state} part="root" data-krds-layout="desktop" data-krds-mode=${this.mode} id="help-panel" aria-labelledby="help-title" tabindex="-1" ?hidden=${!this.committedOpen}>${content}</aside>`;
        return html`<button data-krds-component="help-panel" data-krds-part="opener" data-krds-state="" part="opener" type="button" aria-controls="help-panel" aria-expanded=${this.committedOpen} @click=${() => this.show(true)}>도움말</button>${this.hideTopicTriggers ? '' : this.topics.map(topic => html`<button data-krds-component="help-panel" data-krds-part="topic-trigger" data-krds-state="" part="topic-trigger" type="button" @click=${() => this.selectTopic(topic.id)}>${topic.title} 도움말</button>`)}${panel}`; }
}
