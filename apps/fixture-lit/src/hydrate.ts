import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import '@unofficial-krds/tokens/tokens.css';
// Rolldown evaluates the shared chunk holding LitElement before a sibling static import of the hydrate support.
const elementsLoadedAfterHydrateSupport = await import('@unofficial-krds/lit');
const state = JSON.parse(document.getElementById('krds-hydration-state')?.textContent ?? '{}') as Record<string, Record<string, unknown>>;
for (const [id, props] of Object.entries(state)) {
    const element = document.getElementById(id);
    if (element) {
        if (element.localName === 'krds-pagination')
            props.hrefForPage = (page: number) => `#page-${page}`;
        Object.assign(element, props);
    }
}
elementsLoadedAfterHydrateSupport.registerKrdsElements(customElements);
for (const element of document.querySelectorAll('[defer-hydration]'))
    element.removeAttribute('defer-hydration');
