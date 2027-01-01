import type { ComponentInternals, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { TabItem, TabsProps } from './types.js';
import type { TabsIds } from '@unofficial-krds/contracts';
declare const Tabs: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<TabsProps & TabsIds<TabItem, Id, Used>>): SvelteComponent<TabsProps & TabsIds<TabItem, Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: TabsProps & TabsIds<TabItem, Id, Used>): object;
};
export default Tabs;
