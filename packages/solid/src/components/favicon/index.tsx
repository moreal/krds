import { useKrdsEnvironment } from '../../providers';
import { createEffect } from 'solid-js';
import type { FaviconContract } from '@unofficial-krds/contracts';
export type FaviconProps = FaviconContract;
/** Owned head nodes, not a body placeholder. Host must supply cleared local assets. */
export function Favicon(props: FaviconProps) { const environment=useKrdsEnvironment(); createEffect(() => {
    // Track every asset field; the apply phase only touches the document.
    const document=environment.getDocument();
    if(!document)return undefined;
    const links: { rel: string; href: string; type: string; sizes: string; media?: string }[] = [];
    for (const [asset, rel, media] of [[props.light, 'icon', props.dark ? '(prefers-color-scheme: light)' : undefined], [props.dark, 'icon', '(prefers-color-scheme: dark)'], [props.touchIcon, 'apple-touch-icon', undefined]] as const) {
        if (asset)
            links.push({ rel, href: asset.href, type: asset.type, sizes: asset.sizes, media });
    }
    return { document, links };
}, target => { if (!target) return; const nodes: HTMLLinkElement[] = []; for (const { rel, href, type, sizes, media } of target.links) {
    const link = target.document.createElement('link');
    link.rel = rel;
    link.href = href;
    link.type = type;
    link.sizes.value = sizes;
    if (media)
        link.media = media;
    target.document.head.append(link);
    nodes.push(link);
} return () => nodes.forEach(node => node.remove()); }); return null; }
