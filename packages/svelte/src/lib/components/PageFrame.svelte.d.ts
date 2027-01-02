import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { HeaderIds, PageFrameContract } from '@unofficial-krds/contracts';
export type PageFrameProps = PageFrameContract & { beforeMain?: Snippet; children: Snippet };
type Listed<Id extends string, Current extends string> = PageFrameProps & { header: HeaderIds<Id, Current> };
declare const component: {
  new <const Id extends string, const Current extends string>(options: ComponentConstructorOptions<Listed<Id, Current>>): SvelteComponent<Listed<Id, Current>>;
  <const Id extends string, const Current extends string>(internals: ComponentInternals, props: Listed<Id, Current>): object;
};
export default component;
