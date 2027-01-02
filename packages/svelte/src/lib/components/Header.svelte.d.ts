import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { HeaderContract, HeaderIds } from '@unofficial-krds/contracts';
export type HeaderProps = HeaderContract ;
declare const component: {
  new <const Id extends string, const Current extends string>(options: ComponentConstructorOptions<HeaderProps & HeaderIds<Id, Current>>): SvelteComponent<HeaderProps & HeaderIds<Id, Current>>;
  <const Id extends string, const Current extends string>(internals: ComponentInternals, props: HeaderProps & HeaderIds<Id, Current>): object;
};
export default component;
