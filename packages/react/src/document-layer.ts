interface LayerEntry {
    dialog: HTMLElement;
    portal: HTMLElement;
}
interface DocumentLayers {
    entries: LayerEntry[];
    priorInert: Map<HTMLElement, boolean>;
    overflow: string;
    priority: string;
    observer: MutationObserver;
}
const documents = new WeakMap<Document, DocumentLayers>();

function refreshIsolation(doc: Document, state: DocumentLayers) {
    for (const [node, inert] of state.priorInert) node.inert = inert;
    state.priorInert.clear();
    const top = state.entries.at(-1);
    if (!top) return;
    for (const child of Array.from(doc.body.children)) {
        if (!(child instanceof (doc.defaultView?.HTMLElement ?? HTMLElement)) || child === top.portal) continue;
        state.priorInert.set(child, child.inert);
        child.inert = true;
    }
}

export function acquireDocumentLayer(doc: Document, dialog: HTMLElement, portal: HTMLElement) {
    let state = documents.get(doc);
    if (!state) {
        const owned: DocumentLayers = {
            entries: [],
            priorInert: new Map(),
            overflow: doc.body.style.getPropertyValue('overflow'),
            priority: doc.body.style.getPropertyPriority('overflow'),
            observer: new MutationObserver(() => refreshIsolation(doc, owned)),
        };
        state = owned;
        documents.set(doc, owned);
        owned.observer.observe(doc.body, { childList: true });
        doc.body.style.setProperty('overflow', 'hidden');
    }
    const owned = state;
    const entry = { dialog, portal };
    owned.entries.push(entry);
    refreshIsolation(doc, owned);
    return {
        top: () => owned.entries.at(-1) === entry,
        depth: owned.entries.length,
        release() {
            const index = owned.entries.indexOf(entry);
            if (index < 0) return;
            owned.entries.splice(index, 1);
            refreshIsolation(doc, owned);
            if (owned.entries.length) return;
            owned.observer.disconnect();
            if (owned.overflow) doc.body.style.setProperty('overflow', owned.overflow, owned.priority);
            else doc.body.style.removeProperty('overflow');
            documents.delete(doc);
        },
    };
}

type EscapeHandler = (event: KeyboardEvent) => void;
interface EscapeClaims {
    popovers: EscapeHandler[];
    layers: EscapeHandler[];
    dispatch: (event: KeyboardEvent) => void;
}
const escapeClaims = new WeakMap<Document, EscapeClaims>();

function claimDocumentEscape(doc: Document, tier: 'popovers' | 'layers', handle: EscapeHandler) {
    let claims = escapeClaims.get(doc);
    if (!claims) {
        const owned: EscapeClaims = {
            popovers: [],
            layers: [],
            dispatch: event => {
                if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
                for (const tier of [owned.popovers, owned.layers]) {
                    for (const claim of [...tier].reverse()) {
                        claim(event);
                        if (event.defaultPrevented) return;
                    }
                }
            },
        };
        claims = owned;
        escapeClaims.set(doc, owned);
        doc.addEventListener('keydown', owned.dispatch);
    }
    const owned = claims;
    owned[tier].push(handle);
    return () => {
        const index = owned[tier].indexOf(handle);
        if (index >= 0) owned[tier].splice(index, 1);
        if (owned.popovers.length || owned.layers.length) return;
        doc.removeEventListener('keydown', owned.dispatch);
        escapeClaims.delete(doc);
    };
}
export const claimPopoverEscape = (doc: Document, handle: EscapeHandler) => claimDocumentEscape(doc, 'popovers', handle);
export const claimLayerEscape = (doc: Document, handle: EscapeHandler) => claimDocumentEscape(doc, 'layers', handle);
