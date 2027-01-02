import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { TableContract, TableIds } from '@unofficial-krds/contracts';
export type TableProps = TableContract ;
declare const component: {
  new <const Id extends string, const Header extends string, const Sorted extends string>(options: ComponentConstructorOptions<TableProps & TableIds<Id, Header, Sorted>>): SvelteComponent<TableProps & TableIds<Id, Header, Sorted>>;
  <const Id extends string, const Header extends string, const Sorted extends string>(internals: ComponentInternals, props: TableProps & TableIds<Id, Header, Sorted>): object;
};
export default component;
