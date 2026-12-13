import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { KrdsElement, ValueState } from '../base.js';
import { target } from '../catalog-support.js';
import { SurfaceController } from '../../controllers/surface-controller.js';
export class BottomSheet extends KrdsElement {
    static override properties = { open: { type: Boolean }, defaultOpen: { type: Boolean, attribute: 'default-open' }, title: { type: String }, description: { type: String }, initialFocusId: { type: String, attribute: 'initial-focus-id' }, returnFocusId: { type: String, attribute: 'return-focus-id' }, dismissOnOutside: { type: Boolean, attribute: 'dismiss-on-outside' }, body: { attribute: false }, actions: { attribute: false }, slottedActions: { state: true } };
    declare open: boolean | undefined;
    declare defaultOpen: boolean | undefined;
    declare description: string;
    declare initialFocusId: string;
    declare returnFocusId: string;
    declare dismissOnOutside: boolean;
    declare body: unknown;
    /** Content of the action area below the body; light-DOM children with `slot="actions"` are placed there too. */
    declare actions: unknown;
    declare private slottedActions: boolean;
    private state = new ValueState<boolean>();
    private pointerStart: number | undefined;
    private dragged = false;
    readonly surface = new SurfaceController(this, { open: () => this.committedOpen, modal: () => true, onClose: () => this.close('escape'), openerFallback: () => target(this, this.returnFocusId), initialFocus: () => this.initialFocusId ? this.renderRoot.querySelector<HTMLElement>(`#${CSS.escape(this.initialFocusId)}`) ?? target(this, this.initialFocusId) : undefined });
    constructor() { super(); this.description = ''; this.initialFocusId = ''; this.returnFocusId = ''; this.dismissOnOutside = false; this.body = ''; this.actions = ''; this.slottedActions = false; }
    get committedOpen() { return this.state.read(this.open, this.defaultOpen, () => false); }
    private close(reason: 'close' | 'escape' | 'outside' | 'drag') { if (!this.committedOpen)
        return; this.state.set(false); this.emit('open-change', { open: false, reason }); this.requestUpdate(); if (!this.committedOpen)
        this.emit('cancel', {}); }
    override render() { if (!this.title)
        throw new TypeError('Bottom sheet requires title'); const state = this.committedOpen ? 'open' : 'closed'; return html `<dialog id="dialog" data-krds-component="modal" data-krds-part="content" data-krds-state=${state} data-krds-hosts="bottom-sheet" part="content" aria-labelledby="title" aria-describedby=${ifDefined(this.description ? 'description' : undefined)} tabindex="-1" @click=${(event: MouseEvent) => { if (event.target === event.currentTarget && this.dismissOnOutside) {
        const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
        if (event.clientY < rect.top || event.clientX < rect.left || event.clientX > rect.right)
            this.close('outside');
    } }}><div data-krds-component="modal" data-krds-part="body" data-krds-state=""><div data-krds-component="bottom-sheet" data-krds-part="root" data-krds-state=${state} part="root"><button data-krds-component="bottom-sheet" data-krds-part="handle" data-krds-state="" part="handle" type="button" tabindex="-1" aria-label="시트 닫기" style="touch-action:none" @click=${(event: MouseEvent) => { if (this.dragged && event.detail !== 0) { this.dragged = false; event.preventDefault(); return; } this.dragged = false; this.close('close'); }} @pointerdown=${(event: PointerEvent) => { this.dragged = false; this.pointerStart = event.clientY; (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); }} @pointerup=${(event: PointerEvent) => { if (this.pointerStart !== undefined && event.clientY - this.pointerStart > 80) { this.dragged = true; this.close('drag'); } this.pointerStart = undefined; }} @pointercancel=${() => { this.pointerStart = undefined; this.dragged = false; }}></button><div data-krds-component="bottom-sheet" data-krds-part="header" data-krds-state="" part="header"><h2 id="title" data-krds-component="bottom-sheet" data-krds-part="title" data-krds-state="" part="title">${this.title}</h2><button id="close" data-krds-component="bottom-sheet" data-krds-part="close" data-krds-state="" part="close" type="button" @click=${() => this.close('close')}>닫기</button></div>${this.description ? html `<p id="description">${this.description}</p>` : ''}<div data-krds-component="bottom-sheet" data-krds-part="body" data-krds-state="" part="body">${this.body}<slot></slot></div></div></div><div data-krds-component="modal" data-krds-part="actions" data-krds-state="" ?hidden=${!this.slottedActions && (this.actions === '' || this.actions == null)}><div data-krds-component="bottom-sheet" data-krds-part="actions" data-krds-state="" part="actions">${this.actions}<slot name="actions" @slotchange=${(event: Event) => { this.slottedActions = (event.target as HTMLSlotElement).assignedNodes({ flatten: true }).some(node => node.nodeType === Node.ELEMENT_NODE || !!node.textContent?.trim()); }}></slot></div></div></dialog>`; }
}
