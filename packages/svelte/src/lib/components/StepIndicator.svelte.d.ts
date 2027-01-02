import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { StepIndicatorContract, StepIndicatorIds, StepIndicatorStep } from '@unofficial-krds/contracts';
export type StepIndicatorProps = StepIndicatorContract & { optionalAction?:Snippet<[StepIndicatorStep,StepIndicatorStep|undefined]> };
declare const component: {
  new <const Id extends string, const Current extends string, const Completed extends string>(options: ComponentConstructorOptions<StepIndicatorProps & StepIndicatorIds<Id, Current, Completed>>): SvelteComponent<StepIndicatorProps & StepIndicatorIds<Id, Current, Completed>>;
  <const Id extends string, const Current extends string, const Completed extends string>(internals: ComponentInternals, props: StepIndicatorProps & StepIndicatorIds<Id, Current, Completed>): object;
};
export default component;
