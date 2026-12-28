import type { ReactiveController, LitElement } from 'lit';
import { deepActive, shadowFocusables, composedParent, trapComposedTab } from '../components/base.js';
import { usable, focusTarget } from '../components/catalog-support.js';
import { activateModal, deactivateModal, topModal } from './modal-lifecycle.js';
export function restoreModalAware(host: LitElement, candidates: readonly (HTMLElement | null)[]) {
    const modal = topModal(host.ownerDocument);
    const inside = (element: HTMLElement) => { let current: Element | null = element; while (current) {
        if (current === modal)
            return true;
        current = composedParent(current);
    } return false; };
    for (const candidate of candidates)
        if (usable(candidate) && (!modal || inside(candidate))) {
            focusTarget(candidate);
            return;
        }
    if (modal) {
        (shadowFocusables(modal)[0] ?? modal).focus();
        return;
    }
    focusTarget(host.ownerDocument.body);
}
export class SurfaceController implements ReactiveController {
    private surface: HTMLElement | null = null;
    private active = false;
    private modal = false;
    private opener: HTMLElement | null = null;
    private closeFallback: (() => HTMLElement | null) | undefined;
    constructor(private host: LitElement, private options: {
        open: () => boolean;
        modal: () => boolean;
        onClose: () => void;
        preferredReturn?: () => HTMLElement | null;
        fallback?: () => HTMLElement | null;
        openerFallback?: () => HTMLElement | null; initialFocus?: () => HTMLElement | null | undefined; suppressEntryFocus?: () => boolean; surface?: () => HTMLElement | null;
    }) { host.addController(this); }
    hostUpdated() {
        const surface = this.options.surface ? this.options.surface() : this.host.renderRoot.querySelector('dialog');
        const open = this.options.open();
        const modal = this.options.modal();
        if (this.active && (!open || surface !== this.surface || modal !== this.modal))
            this.close(!open);
        this.surface = surface;
        if (open && surface && !this.active) {
            const active = deepActive(this.host.ownerDocument);
            this.opener = active instanceof HTMLElement && active !== this.host.ownerDocument.body ? active : null;
            this.modal = modal;
            this.active = true;
            const preferred = this.options.preferredReturn?.();
            if (modal && !this.options.suppressEntryFocus?.() && usable(preferred ?? null))
                preferred!.focus();
            surface.addEventListener('cancel', this.cancel);
            surface.addEventListener('keydown', this.key);
            if (surface instanceof HTMLDialogElement) {
                if (surface.open) surface.close();
                if (modal) activateModal(surface);
                else surface.show();
            }
            if (modal && !this.options.suppressEntryFocus?.()) {
                try {
                    const requested = this.options.initialFocus?.();
                    const initial = requested === undefined ? surface : requested;
                    if (!initial || initial !== surface && initial !== shadowFocusables(surface)[0]) throw new TypeError('initialFocusId must identify the dialog or its first interactive element');
                    initial.focus();
                } catch (error) {
                    this.close(false);
                    throw error;
                }
            }
        }
    }
    private cancel = (event: Event) => { event.preventDefault(); if (!this.modal || this.surface === topModal(this.host.ownerDocument)) this.options.onClose(); };
    private key = (event: KeyboardEvent) => {
        if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || this.modal && this.surface !== topModal(this.host.ownerDocument))
            return;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            this.options.onClose();
        }
        if (event.key === 'Tab' && this.modal && this.surface) trapComposedTab(event, this.host.ownerDocument, this.surface);
    };
    private close(restore: boolean) {
        this.surface?.removeEventListener('cancel', this.cancel);
        this.surface?.removeEventListener('keydown', this.key);
        if (this.surface instanceof HTMLDialogElement) {
            if (this.modal) deactivateModal(this.surface);
            else this.surface.close();
        }
        this.active = false;
        if (restore) restoreModalAware(this.host, [this.options.preferredReturn?.() ?? null, this.options.fallback?.() ?? null, this.opener, this.options.openerFallback?.() ?? null]);
        this.opener = null;
    }
    hostDisconnected() { if (this.active)
        this.close(true); }
}
