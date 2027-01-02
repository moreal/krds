import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { InPageNavigationContract, InPageNavigationIds } from '@unofficial-krds/contracts';
export type InPageNavigationProps = InPageNavigationContract ;
declare const component: {
  new <const Id extends string, const Active extends string>(options: ComponentConstructorOptions<InPageNavigationProps & InPageNavigationIds<Id, Active>>): SvelteComponent<InPageNavigationProps & InPageNavigationIds<Id, Active>>;
  <const Id extends string, const Active extends string>(internals: ComponentInternals, props: InPageNavigationProps & InPageNavigationIds<Id, Active>): object;
};
export default component;
