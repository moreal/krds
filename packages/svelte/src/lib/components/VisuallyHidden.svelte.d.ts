import type { Component, Snippet } from 'svelte';
import type { HiddenText, VisuallyHiddenContract } from '@unofficial-krds/contracts';
export type VisuallyHiddenProps = VisuallyHiddenContract & HiddenText<Snippet> & { surrogate?:Snippet };
declare const component: Component<VisuallyHiddenProps>;
export default component;
