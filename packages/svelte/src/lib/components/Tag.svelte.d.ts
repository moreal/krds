import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { TagContract, TagIds } from '@unofficial-krds/contracts';
export type TagProps = TagContract ;
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<TagProps & TagIds<Id, Used>>): SvelteComponent<TagProps & TagIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: TagProps & TagIds<Id, Used>): object;
};
export default component;
