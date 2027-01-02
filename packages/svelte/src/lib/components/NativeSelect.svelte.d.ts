import type { ComponentInternals, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { NativeSelectProps } from './types.js';
import type { NativeSelectIds } from '@unofficial-krds/contracts';
declare const NativeSelect: {
  new <const Id extends string, const Used extends string>(options: ComponentConstructorOptions<NativeSelectProps & NativeSelectIds<Id, Used>>): SvelteComponent<NativeSelectProps & NativeSelectIds<Id, Used>>;
  <const Id extends string, const Used extends string>(internals: ComponentInternals, props: NativeSelectProps & NativeSelectIds<Id, Used>): object;
};
export default NativeSelect;
