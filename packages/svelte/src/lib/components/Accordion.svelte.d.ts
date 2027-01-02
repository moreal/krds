import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { AccordionContract, AccordionIds } from '@unofficial-krds/contracts';
export type AccordionProps = AccordionContract & { panel?: Snippet<[{id:string;title:string;content:string}]> };
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<AccordionProps & AccordionIds<Id, Used>>): SvelteComponent<AccordionProps & AccordionIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: AccordionProps & AccordionIds<Id, Used>): object;
};
export default component;
