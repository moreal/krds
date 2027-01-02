import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { HelpPanelContract, HelpPanelIds } from '@unofficial-krds/contracts';
export type HelpPanelProps = HelpPanelContract & { openerId?:string; hideOpener?:boolean; hideTopicTriggers?:boolean };
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<HelpPanelProps & HelpPanelIds<Id, Used>>): SvelteComponent<HelpPanelProps & HelpPanelIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: HelpPanelProps & HelpPanelIds<Id, Used>): object;
};
export default component;
