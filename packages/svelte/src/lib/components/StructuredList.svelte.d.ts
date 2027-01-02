import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { StructuredListContract, StructuredListIds } from '@unofficial-krds/contracts';
export type StructuredListProps = StructuredListContract & { toolbarContent?:Snippet; actions?:Snippet<[import("@unofficial-krds/contracts").StructuredListItem]> };
declare const component: {
  new <const Id extends string, const Selected extends string, const Column extends string, const Key extends string>(options: ComponentConstructorOptions<StructuredListProps & StructuredListIds<Id, Selected, Column, Key>>): SvelteComponent<StructuredListProps & StructuredListIds<Id, Selected, Column, Key>>;
  <const Id extends string, const Selected extends string, const Column extends string, const Key extends string>(internals: ComponentInternals, props: StructuredListProps & StructuredListIds<Id, Selected, Column, Key>): object;
};
export default component;
