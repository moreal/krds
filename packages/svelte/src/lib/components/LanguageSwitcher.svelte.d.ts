import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { LanguageSwitcherContract, LanguageSwitcherIds } from '@unofficial-krds/contracts';
export type LanguageSwitcherProps = LanguageSwitcherContract ;
declare const component: {
  new <const Locale extends string, const Current extends string>(options: ComponentConstructorOptions<LanguageSwitcherProps & LanguageSwitcherIds<Locale, Current>>): SvelteComponent<LanguageSwitcherProps & LanguageSwitcherIds<Locale, Current>>;
  <const Locale extends string, const Current extends string>(internals: ComponentInternals, props: LanguageSwitcherProps & LanguageSwitcherIds<Locale, Current>): object;
};
export default component;
