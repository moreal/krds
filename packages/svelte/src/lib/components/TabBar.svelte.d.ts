import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { TabBarContract, TabBarIds } from '@unofficial-krds/contracts';
export type TabBarProps = TabBarContract & { icons?:Readonly<Record<string,Snippet>> };
declare const component: {
  new <const Id extends string, const Current extends string>(options: ComponentConstructorOptions<TabBarProps & TabBarIds<Id, Current>>): SvelteComponent<TabBarProps & TabBarIds<Id, Current>>;
  <const Id extends string, const Current extends string>(internals: ComponentInternals, props: TabBarProps & TabBarIds<Id, Current>): object;
};
export default component;
