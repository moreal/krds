import type { StructuredListIds } from '@unofficial-krds/contracts';
import type { ReactNode, ReactElement } from 'react';
import { highlightSegments, metadataLabels, type StructuredListContract } from '@unofficial-krds/contracts';
import { part } from '../../catalog-utils.js';
export type StructuredListProps = StructuredListContract & {
    title?: string;
    itemActions?: Readonly<Record<string, ReactNode>>;
    pagination?: ReactNode;
};
export function StructuredList<const Id extends string, const Selected extends string>(props: StructuredListProps & StructuredListIds<Id, Selected>): ReactElement;
export function StructuredList({ items, variant = 'list', toolbar, selection, sort, highlightTerms, title, onToolbarAction, itemActions, pagination }: StructuredListProps) {
    const marked = (text: string) => highlightSegments(text, highlightTerms).map((segment, i) => segment.match ? <mark {...part('structured-list', 'mark')} key={i}>{segment.text}</mark> : segment.text);
    type Item = StructuredListProps['items'][number];
    const preview = (item: Item) => item.image && <img {...part('structured-list', 'preview')} src={item.image.src} alt={item.image.alt}/>;
    const heading = (item: Item) => item.href ? <a {...part('structured-list', 'cta')} href={item.href}>{marked(item.title)}</a> : marked(item.title);
    const checkbox = (item: Item) => selection && <input type="checkbox" data-selection-id={item.id} aria-label={`${item.title} 선택`} checked={selection.ids.includes(item.id)} onChange={() => selection.onChange({ ids: selection.ids.includes(item.id) ? selection.ids.filter(id => id !== item.id) : [...selection.ids, item.id] })}/>;
    const caption = title ?? '목록';
    const labels = metadataLabels(items);
    const hasTags = items.some(item => item.tags?.length);
    const table = () => <div data-krds-component="structured-list" data-krds-internal="table-scroll" role="region" aria-label={caption} tabIndex={0}><table {...part('structured-list', 'list')}><caption>{caption}</caption><thead><tr>{selection && <th scope="col">선택</th>}<th scope="col">제목</th>{labels.map(label => <th scope="col" key={label}>{label}</th>)}{hasTags && <th scope="col">태그</th>}{itemActions && <th scope="col">작업</th>}</tr></thead><tbody>{items.map(item => <tr {...part('structured-list', 'item', selection?.ids.includes(item.id) ? 'selected' : '')} key={item.id}>{selection && <td>{checkbox(item)}</td>}<th scope="row" {...part('structured-list', 'content')}>{preview(item)}{heading(item)}</th>{labels.map(label => { const value = item.metadata.find(entry => entry.label === label)?.value; return <td {...part('structured-list', 'metadata')} key={label}>{value == null ? '-' : marked(value)}</td>; })}{hasTags && <td {...part('structured-list', 'tags')}>{item.tags?.map(tag => <span key={tag}>{tag}</span>)}</td>}{itemActions && <td {...part('structured-list', 'actions')}>{itemActions[item.id]}</td>}</tr>)}</tbody></table></div>;
    const contents = (item: Item) => <>{preview(item)}<div {...part('structured-list','content')}><h3>{heading(item)}</h3><dl {...part('structured-list', 'metadata')}>{item.metadata.map((field, i) => <div key={i}><dt>{field.label}</dt><dd>{field.value == null ? '-' : marked(field.value)}</dd></div>)}</dl><div {...part('structured-list', 'tags')}>{item.tags?.map(tag => <span key={tag}>{tag}</span>)}</div></div>{checkbox(item)}{itemActions && <div {...part('structured-list', 'actions')}>{itemActions[item.id]}</div>}</>;
    return <section {...part('structured-list', 'root', items.length ? '' : 'empty')} data-krds-variant={variant}>{title && <h2 {...part('structured-list', 'header')}>{title}</h2>}<div {...part('structured-list', 'toolbar')}>{toolbar?.map(action => <button type="button" key={action.id} disabled={action.disabled} onClick={() => onToolbarAction?.({ id: action.id })}>{action.label}</button>)}{sort && <button type="button"  onClick={() => sort.onChange({ key: sort.key, direction: sort.direction === 'ascending' ? 'descending' : 'ascending' })}>정렬 {sort.direction === 'ascending' ? '오름차순' : '내림차순'}</button>}</div>{variant === 'table' ? table() : <ul {...part('structured-list', 'list')}>{items.map(item => <li {...part('structured-list', 'item', selection?.ids.includes(item.id) ? 'selected' : '')} key={item.id}>{contents(item)}</li>)}</ul>}{!items.length && <p role="status">조회 결과가 없습니다.</p>}{pagination && <div {...part('structured-list', 'pagination')}>{pagination}</div>}</section>;
}
