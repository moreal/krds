import { ModalDismissCause } from '../../internal/modal-dismiss-cause';
import { ModalOwnedHeading } from '../../internal/modal-owned-heading';
import { registerModalLayer, activeModalContent } from '../../internal/modal-layer';
import { createEffect, createMemo, createSignal, createUniqueId, flush, omit, onSettled, Show, untrack, useContext } from 'solid-js';
import { Portal, type JSX } from '@solidjs/web';
import type { OpenChangeDetails } from '@unofficial-krds/contracts';
import { useKrdsEnvironment } from '../../providers';
export interface ModalProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'children' | 'onChange'> {
    title: JSX.Element;
    titleId?: string;
    description?: JSX.Element;
    descriptionId?: string;
    children?: JSX.Element;
    actions?: JSX.Element;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (details: OpenChangeDetails) => void;
    closeOnOutsideClick?: boolean;
    showCloseButton?: boolean;
    initialFocusId?: string;
    returnFocusId?: string;
    closeLabel?: string;
    locale?: 'ko-KR' | 'en-US';
}
const focusableSelector = 'a[href],area[href],button,input:not([type="hidden"]),select,textarea,iframe,object,embed,[tabindex],[contenteditable="true"],audio[controls],video[controls]';
function usable(element: Element | null | undefined): element is HTMLElement {
    if (!element || !('focus' in element) || !element.isConnected || element.closest('[hidden],[inert]') || element.matches(':disabled,[aria-disabled="true"]'))
        return false;
    const doc = element.ownerDocument;
    const style = doc.defaultView?.getComputedStyle(element);
    return style?.display !== 'none' && style?.visibility !== 'hidden' && element.getClientRects().length > 0 && element.matches(focusableSelector);
}
function focusables(root: HTMLElement) {
    return Array.from(root.querySelectorAll<HTMLElement>(focusableSelector)).filter(element => usable(element) && element.tabIndex >= 0);
}
function restoreFocus(doc: Document, opener: HTMLElement | undefined, ancestors: HTMLElement[], returnId: string | undefined) {
    const target = usable(opener) ? opener : (returnId && usable(doc.getElementById(returnId)) ? doc.getElementById(returnId) as HTMLElement : ancestors.find(usable));
    if (target) {
        target.focus({ preventScroll: true });
        return;
    }
    // A parent modal still owns focus if an open child was removed with its opener.
    const parent = activeModalContent(doc);
    if (parent) {
        parent.focus({ preventScroll: true });
        return;
    }
    const previous = doc.body.getAttribute('tabindex');
    doc.body.setAttribute('tabindex', '-1');
    doc.body.focus({ preventScroll: true });
    if (previous === null)
        doc.body.removeAttribute('tabindex');
    else
        doc.body.setAttribute('tabindex', previous);
}
/** A Solid-owned portal and actual-open lifecycle; rejected controlled requests retain isolation. */
export function Modal(props: ModalProps) {
    const rest = omit(props, 'title', 'titleId', 'description', 'descriptionId', 'children', 'actions', 'open', 'defaultOpen', 'onOpenChange', 'closeOnOutsideClick', 'showCloseButton', 'initialFocusId', 'returnFocusId', 'closeLabel', 'locale', 'id', 'ref');
    const environment = useKrdsEnvironment();
    const ownedTitle = useContext(ModalOwnedHeading);
    const dismissTransport = useContext(ModalDismissCause);
    // One-time snapshots, as in the contract: the composing surface fixes its title id at creation,
    // the controlled mode cannot change, and defaultOpen is a seed.
    const { ownedHeading, reportDismissCause, controlled, initial } = untrack(() => {
        const titleId = props.titleId;
        const controlled = props.open !== undefined;
        if (controlled && props.defaultOpen !== undefined)
            throw new TypeError('Modal cannot combine open and defaultOpen');
        return {
            // Only the Modal composed by the surface that owns this exact title id yields its visible heading.
            ownedHeading: titleId != null && ownedTitle === titleId,
            reportDismissCause: titleId != null && dismissTransport?.titleId === titleId ? dismissTransport.report : undefined,
            controlled,
            initial: props.defaultOpen ?? false,
        };
    });
    const generated = `krds-modal-${createUniqueId()}`;
    // `false` is Solid 2's attribute-removal value; like `undefined` it selects the generated id.
    const contentId = () => props.id === undefined || props.id === false ? generated : props.id;
    const [internal, setInternal] = createSignal(initial);
    const validOpen = () => {
        if ((props.open !== undefined) !== controlled)
            throw new TypeError('Modal cannot change controlled mode');
        if (props.title == null || typeof props.title === 'boolean' || (typeof props.title === 'string' && !props.title.trim()))
            throw new TypeError('Modal requires a visible title');
        if (props.closeLabel !== undefined && !props.closeLabel.trim())
            throw new TypeError('Modal closeLabel cannot be blank');
        if (props.locale !== undefined && !['ko-KR', 'en-US'].includes(props.locale))
            throw new TypeError('Invalid Modal locale');
        return controlled ? props.open! : internal();
    };
    // Configuration errors throw from render() with their own type; a memo read would wrap them.
    const initiallyOpen = untrack(validOpen);
    const isOpen = createMemo(validOpen);
    const requestClose = (reason: 'close' | 'escape' | 'outside' = 'close') => {
        if (!isOpen())
            return;
        reportDismissCause?.(reason);
        if (!controlled) {
            setInternal(false);
            // The modal closes (and restores focus) before the host hears about it, as Solid 1 applied writes synchronously.
            flush();
        }
        props.onOpenChange?.({ open: false });
    };
    // WebKit does not focus a native button on every pointer activation. Capture the
    // actual opening gesture before the host changes its controlled open prop.
    let openingGesture: HTMLElement | undefined;
    onSettled(() => {
        const doc = environment.getDocument();
        if (!doc)
            return;
        const capture = (event: Event) => {
            if (isOpen())
                return;
            const target = event.target instanceof Element ? event.target.closest(focusableSelector) : undefined;
            openingGesture = usable(target) ? target : undefined;
            const current = openingGesture;
            setTimeout(() => { if (openingGesture === current)
                openingGesture = undefined; }, 0);
        };
        doc.addEventListener('click', capture, true);
        return () => doc.removeEventListener('click', capture, true);
    });
    let firstOpening = true;
    function OpenModal() {
        const ownerDocument = environment.getDocument();
        if (!ownerDocument)
            return null;
        const doc: Document = ownerDocument;
        const active = doc.activeElement;
        // Initial mount is not an opening action, even when an unrelated control was focused.
        const withoutOpeningAction = firstOpening && initiallyOpen;
        firstOpening = false;
        const opener = withoutOpeningAction ? undefined : usable(openingGesture) ? openingGesture : active !== doc.body && active && 'focus' in active ? active as HTMLElement : undefined;
        const ancestors: HTMLElement[] = [];
        let ancestor = opener?.parentElement;
        while (ancestor && ancestor !== doc.body) {
            ancestors.push(ancestor);
            ancestor = ancestor.parentElement;
        }
        let root!: HTMLDivElement;
        let content!: HTMLDivElement;
        let backdrop!: HTMLDivElement;
        let controller: ReturnType<typeof registerModalLayer> | undefined;
        let pointerStart: number | undefined;
        const clearPointer = () => { pointerStart = undefined; };
        const pointerDown = (event: PointerEvent) => {
            pointerStart = controller?.top() && event.target === backdrop && event.button === 0 && event.isPrimary ? event.pointerId : undefined;
        };
        const pointerUp = (event: PointerEvent) => {
            const dismiss = pointerStart === event.pointerId && event.target === backdrop && event.button === 0 && event.isPrimary;
            clearPointer();
            if (dismiss && props.closeOnOutsideClick && controller?.top())
                requestClose('outside');
        };
        const entryFocus = () => {
            const first = focusables(content)[0];
            const requested = props.initialFocusId ? doc.getElementById(props.initialFocusId) : content;
            if (requested !== content && requested !== first)
                throw new TypeError('Modal initialFocusId must identify the dialog or its first interactive element');
            (requested as HTMLElement).focus({ preventScroll: true });
        };
        const keydown = (event: KeyboardEvent) => {
            if (!controller?.top() || event.defaultPrevented || event.isComposing || event.keyCode === 229)
                return;
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                requestClose('escape');
            }
            else if (event.key === 'Tab') {
                const elements = focusables(content);
                const first = elements[0];
                const last = elements.at(-1);
                if (!first) {
                    event.preventDefault();
                    content.focus();
                }
                else if (event.shiftKey && (doc.activeElement === first || doc.activeElement === content)) {
                    event.preventDefault();
                    last!.focus();
                }
                else if (!event.shiftKey && (doc.activeElement === last || doc.activeElement === content)) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };
        const focusin = (event: FocusEvent) => { if (controller?.top() && !content.contains(event.target as Node))
            content.focus({ preventScroll: true }); };
        // The lifecycle belongs to the portal content: while hydrating, a Portal renders its children
        // only after the server markup is adopted, so the surface settles when its own nodes exist.
        function Surface() {
            // Effects apply in creation order once the surface is attached. Created before the content they wrap,
            // these apply before any nested component's effects start listening, so entry focus is not an outside
            // focus for them (as with onMount in Solid 1); onSettled would run after them.
            // Layer and listeners first, so their teardown is owned even when the checks below throw.
            createEffect(() => true, () => {
                controller = registerModalLayer(doc, { root, content });
                doc.addEventListener('keydown', keydown);
                doc.addEventListener('focusin', focusin);
                // Observe the complete gesture, including ends outside the backdrop or a stopped bubble.
                doc.addEventListener('pointerdown', pointerDown, true);
                doc.addEventListener('pointerup', pointerUp, true);
                doc.addEventListener('pointercancel', clearPointer, true);
                doc.addEventListener('lostpointercapture', clearPointer, true);
                doc.defaultView?.addEventListener('blur', clearPointer);
                return () => {
                    doc.removeEventListener('keydown', keydown);
                    doc.removeEventListener('focusin', focusin);
                    doc.removeEventListener('pointerdown', pointerDown, true);
                    doc.removeEventListener('pointerup', pointerUp, true);
                    doc.removeEventListener('pointercancel', clearPointer, true);
                    doc.removeEventListener('lostpointercapture', clearPointer, true);
                    doc.defaultView?.removeEventListener('blur', clearPointer);
                    clearPointer();
                    const wasTop = controller?.top();
                    controller?.release();
                    if (!wasTop)
                        return;
                    const returnId = untrack(() => props.returnFocusId);
                    restoreFocus(doc, opener, ancestors, returnId);
                    // Writes made together land in one flush, so the opener can be removed by the same update
                    // that closes this modal, after this cleanup. Once that flush is done, a lost focus is restored again.
                    const restored = doc.activeElement;
                    queueMicrotask(() => {
                        if (restored && !restored.isConnected && (!doc.activeElement || doc.activeElement === doc.body))
                            restoreFocus(doc, opener, ancestors, returnId);
                    });
                };
            });
            // Configuration errors remain catchable by an Errored boundary.
            // Entry focus is a one-time action when the surface opens, so its configuration is a deliberate snapshot.
            createEffect(() => true, () => untrack(() => {
                if (props.showCloseButton === false && !focusables(content).some(element => element.matches('button,[role="button"]')))
                    throw new TypeError('Modal without its icon close button requires an enabled explicit close action');
                entryFocus();
            }));
            return <div ref={root} data-krds-component="modal" data-krds-part="root" data-krds-state="open" dir={props.dir || environment.direction()} lang={(props.locale ?? environment.locale()).slice(0, 2)} style={{ position: 'fixed', inset: '0', 'z-index': '1000' }}>
          <div ref={backdrop} data-krds-component="modal" data-krds-part="backdrop" data-krds-state="open"/>
          <div {...rest} ref={[(element: HTMLDivElement) => { content = element; }, props.ref]} id={contentId()} role="dialog" aria-modal="true" aria-labelledby={props.titleId ?? `${contentId()}-title`} aria-describedby={props.description != null ? props.descriptionId ?? `${contentId()}-description` : undefined} tabindex={-1} data-krds-component="modal" data-krds-part="content" data-krds-state="open">
            <Show when={!ownedHeading}><h2 id={props.titleId ?? `${contentId()}-title`} data-krds-component="modal" data-krds-part="title" data-krds-state="">{props.title}</h2></Show>
            <Show when={!ownedHeading && props.description != null}><div id={props.descriptionId ?? `${contentId()}-description`} data-krds-component="modal" data-krds-part="description" data-krds-state="">{props.description}</div></Show>
            <div data-krds-component="modal" data-krds-part="body" data-krds-state="">{props.children}</div>
            <Show when={props.actions != null}><div data-krds-component="modal" data-krds-part="actions" data-krds-state="">{props.actions}</div></Show>
            <Show when={props.showCloseButton !== false}><button type="button" aria-label={props.closeLabel ?? ((props.locale ?? environment.locale()) === 'en-US' ? 'Close' : '닫기')} onClick={() => requestClose('close')} data-krds-component="modal" data-krds-part="close" data-krds-state=""><span aria-hidden="true">×</span></button></Show>
          </div>
        </div>;
        }
        return <Portal mount={doc.body}><Surface /></Portal>;
    }
    return <Show when={isOpen()}><OpenModal /></Show>;
}
