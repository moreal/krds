import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { CoachMarkContract, CoachMarkIds } from '@unofficial-krds/contracts';
export type CoachMarkProps = CoachMarkContract & { panelId?:string };
declare const component: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<CoachMarkProps & CoachMarkIds<Id, Used>>): SvelteComponent<CoachMarkProps & CoachMarkIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: CoachMarkProps & CoachMarkIds<Id, Used>): object;
};
export default component;
