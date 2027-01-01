import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { SideNavigationContract, SideNavigationIds } from '@unofficial-krds/contracts';
export type SideNavigationProps = SideNavigationContract ;
declare const component: {
  new <const Id extends string, const Current extends string, const Expanded extends string>(options: ComponentConstructorOptions<SideNavigationProps & SideNavigationIds<Id, Current, Expanded>>): SvelteComponent<SideNavigationProps & SideNavigationIds<Id, Current, Expanded>>;
  <const Id extends string, const Current extends string, const Expanded extends string>(internals: ComponentInternals, props: SideNavigationProps & SideNavigationIds<Id, Current, Expanded>): object;
};
export default component;
