import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { TextListContract, TextListItem } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';
export type TextListProps = TextListContract & {
  renderItem?: (item: TextListItem) => JSX.Element;
  /** Native ordered-list starting number. Ignored for unordered lists. */
  start?: number;
};
export function TextList(props: TextListProps) {
  const validate = () => {
    const visit = (items: readonly TextListItem[], depth: number) => {
      if (depth > 3 && items.length) throw new TypeError('TextList supports at most three levels');
      items.forEach(item => visit(item.children ?? [], depth + 1));
    };
    visit(props.items, 1);
  };
  // Configuration errors throw from render(); the effect keeps checking later changes.
  validateConfiguration(validate);
  function Items(p: { items: readonly TextListItem[]; level: number }) {
    const contents = () => <For each={p.items}>{item => <li role="listitem" {...owned('text-list', 'item', `level-${p.level}`)}>
      <Show when={props.renderItem} fallback={<span {...owned('text-list', 'content')}>{item.content}</span>}>
        <div {...owned('text-list', 'content')}>{props.renderItem?.(item)}</div>
      </Show>
      <Show when={item.children?.length}><Items items={item.children!} level={p.level + 1} /></Show>
    </li>}</For>;
    return <Show when={props.ordered} fallback={<ul role="list" {...owned('text-list', p.level === 1 ? 'root' : 'nested-list')} data-krds-ordering="unordered" data-krds-marker={props.marker ?? 'dot'}>{contents()}</ul>}>
      <ol role="list" start={p.level === 1 ? props.start : undefined} {...owned('text-list', p.level === 1 ? 'root' : 'nested-list')} data-krds-ordering="ordered">{contents()}</ol>
    </Show>;
  }
  return <Items items={props.items} level={1} />;
}
