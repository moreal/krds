import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { RadioGroupContract, RadioGroupIds } from '@unofficial-krds/contracts';
export type RadioGroupProps = RadioGroupContract ;
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<RadioGroupProps & RadioGroupIds<Id, Used>>): SvelteComponent<RadioGroupProps & RadioGroupIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: RadioGroupProps & RadioGroupIds<Id, Used>): object;
};
export default component;
