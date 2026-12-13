import {guardNativeLinkRequest,nativeLinkRequest}from '../../internal/native-link';
import { $, component$, useSignal, Slot, useId, useComputed$, useVisibleTask$, useTask$, type JSXChildren, type QRL } from '@builder.io/qwik';
import type { PaginationContract } from '@unofficial-krds/contracts';
import { owned, states, safeRel, useField, useReset, useNarrow, usable, focusTarget, restore, ignoredKey, type NativeContract } from '../../internal/catalog';
const PageLink = component$<{
    number: number;
    page: number;
    hrefTemplate?: string;
    hrefForPage$?: QRL<(page: number) => string>;
    label?: string;
    last?: boolean;
    onPageChange$?: QRL<(detail: {
        page: number;
    }) => void>;
}>(p => { const href = useSignal(p.hrefTemplate?.replace('{page}', String(p.number)) ?? `/local/results?page=${p.number}`); useTask$(async ({ track, cleanup }) => {let active=true;cleanup(()=>active=false);const page=track(()=>p.number),template=track(()=>p.hrefTemplate),format=track(()=>p.hrefForPage$);const next=format?await format(page):template?.replace('{page}',String(page))??`/local/results?page=${page}`;if(active)href.value=next;}); return <a {...owned('pagination', p.label === '다음' ? 'next' : p.label === '이전' ? 'previous' : 'link', p.number === p.page ? 'current' : '')} href={p.number === p.page ? undefined : href.value} aria-current={p.number === p.page ? 'page' : undefined} aria-label={p.label || p.number === p.page ? undefined : p.last ? `마지막 페이지, ${p.number}` : `페이지 ${p.number}`} tabIndex={p.number === p.page ? -1 : undefined} rel={p.label === '다음' ? 'next' : p.label === '이전' ? 'prev' : undefined} data-krds-native-request={p.onPageChange$ ? 'true' : undefined} onClick$={[guardNativeLinkRequest,$((event:MouseEvent) => { if (p.number !== p.page && nativeLinkRequest(event))
    return p.onPageChange$?.({ page: p.number }); })]}>{p.label ?? p.number}</a>; });
type PageWindowItem = number | 'start-gap' | 'end-gap';
function pageWindow(total: number, current: number, narrow: boolean): PageWindowItem[] {
    const budget = narrow ? 7 : 11;
    if (total <= budget) return Array.from({ length: total }, (_, index) => index + 1);
    const radius = narrow ? 1 : 3;
    let first = Math.max(2, current - radius), last = Math.min(total - 1, current + radius);
    const size = () => 2 + last - first + 1 + Number(first > 2) + Number(last < total - 1);
    while (size() < budget) { if (first > 2) first--; else if (last < total - 1) last++; else break; }
    return [1, ...(first > 2 ? ['start-gap' as const] : []), ...Array.from({ length: last - first + 1 }, (_, index) => first + index), ...(last < total - 1 ? ['end-gap' as const] : []), total];
}
export type PaginationProps = NativeContract<PaginationContract & {
    hrefTemplate?: string;
}>;
export const Pagination = component$<PaginationProps>((props) => { const page = useField<number>(props, 'page', 'defaultPage', 1), draft = useSignal(String(page.value.value)), submitted = useSignal(false), uid = useId(), root = useSignal<HTMLElement>(); const invalid = useComputed$(() => !/^\d+$/.test(draft.value) || !Number.isSafeInteger(Number(draft.value)) || Number(draft.value) < 1 || Number(draft.value) > props.pageCount); useTask$(({ track }) => { draft.value = String(track(() => page.value.value)); submitted.value = false; }); useReset(root, $(() => { draft.value = String(page.value.value); submitted.value = false; })); const requestPage=$(async(detail:{page:number})=>{await page.request(detail.page,()=>props.onPageChange$?.(detail));});const go=$(async()=>{submitted.value=true;if(!invalid.value)await requestPage({page:Number(draft.value)});}); useVisibleTask$(({ cleanup }) => { const key = (e: KeyboardEvent) => { if (e.key === 'Enter' && (e.target as HTMLElement).id === `${uid}-input`) {
    e.preventDefault();
    if (!ignoredKey(e))
        void go();
} }; document.addEventListener('keydown', key); cleanup(() => document.removeEventListener('keydown', key)); }, { strategy: 'document-ready' }); const narrow = useNarrow(); const numbers = pageWindow(props.pageCount, page.value.value, narrow.value); return <nav ref={root} {...owned('pagination')} data-krds-variant={props.variant ?? 'number-links'} aria-label={props.variant === 'load-more' ? '결과 더보기' : '페이지 이동'}>{props.variant === 'load-more' ? props.loadMore && <><p {...owned('pagination', 'count')} role="status">{props.loadMore.shown} / {props.loadMore.total}</p><button type="button" {...owned('pagination', 'load-more', props.loadMore.pending ? 'pending' : '')} disabled={props.loadMore.pending || props.loadMore.shown >= props.loadMore.total} onClick$={async () => { const before = props.loadMore!.shown; await props.loadMore!.onLoadMore(); await new Promise(r => setTimeout(r, 20)); if (props.loadMore!.shown > before && props.loadMore!.firstNewItemId)
    focusTarget(document.getElementById(props.loadMore!.firstNewItemId)); }}>더 보기</button></> : <>{page.value.value > 1 ? <PageLink number={page.value.value - 1} page={page.value.value} hrefTemplate={props.hrefTemplate} hrefForPage$={props.hrefForPage$} label="이전" onPageChange$={props.onPageChange$?requestPage:undefined}/> : <a {...owned('pagination', 'previous', 'disabled')} role="link" aria-disabled="true">이전</a>}<ol {...owned('pagination', 'list')}>{numbers.map((number, i) => <li key={i} {...owned('pagination', 'item')}>{typeof number === 'number' ? <PageLink number={number} page={page.value.value} last={number === props.pageCount} hrefTemplate={props.hrefTemplate} hrefForPage$={props.hrefForPage$} onPageChange$={props.onPageChange$?requestPage:undefined}/> : <span {...owned('pagination', 'ellipsis')}>…</span>}</li>)}</ol>{page.value.value < props.pageCount ? <PageLink number={page.value.value + 1} page={page.value.value} hrefTemplate={props.hrefTemplate} hrefForPage$={props.hrefForPage$} label="다음" onPageChange$={props.onPageChange$?requestPage:undefined}/> : <a {...owned('pagination', 'next', 'disabled')} role="link" aria-disabled="true">다음</a>}{props.variant === 'direct-page' && <><label for={`${uid}-input`}>페이지</label><input id={`${uid}-input`} {...owned('pagination', 'input', submitted.value && invalid.value ? 'invalid' : '')} inputMode="numeric" type="text" value={draft.value} aria-invalid={submitted.value && invalid.value || undefined} aria-describedby={submitted.value && invalid.value ? `${uid}-error` : undefined} onInput$={(_, e) => draft.value = e.value}/><span {...owned('pagination', 'total')}>/ {props.pageCount}</span><button type="button" {...owned('pagination', 'go')} onClick$={go}>이동</button>{submitted.value && invalid.value && <p id={`${uid}-error`} role="status">1부터 {props.pageCount} 사이의 페이지를 입력하세요.</p>}</>}</>}</nav>; });
