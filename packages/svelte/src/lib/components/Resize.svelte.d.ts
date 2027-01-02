import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { ResizeContract, ResizeIds } from '@unofficial-krds/contracts';
export type ResizeProps = ResizeContract ;
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<ResizeProps & ResizeIds<Id, Used>>): SvelteComponent<ResizeProps & ResizeIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: ResizeProps & ResizeIds<Id, Used>): object;
};
export default component;
