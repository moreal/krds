import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { MainMenuContract, MainMenuIds } from '@unofficial-krds/contracts';
export type MainMenuProps = MainMenuContract & { embedded?:boolean; hideMobileTrigger?:boolean };
declare const component: {
  new <const Id extends string, const Current extends string, const Expanded extends string>(options: ComponentConstructorOptions<MainMenuProps & MainMenuIds<Id, Current, Expanded>>): SvelteComponent<MainMenuProps & MainMenuIds<Id, Current, Expanded>>;
  <const Id extends string, const Current extends string, const Expanded extends string>(internals: ComponentInternals, props: MainMenuProps & MainMenuIds<Id, Current, Expanded>): object;
};
export default component;
