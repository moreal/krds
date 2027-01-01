import type { ComponentInternals, Snippet, SvelteComponent, ComponentConstructorOptions } from 'svelte';
import type { TutorialPanelContract, TutorialPanelIds } from '@unofficial-krds/contracts';
export type TutorialPanelProps = TutorialPanelContract & { help?:Snippet; openerId?:string; startActionPresent?:boolean; delegateEntry?:boolean; id?:string };
declare const component: {
  new <const Task extends string, const Step extends string, const ActiveTask extends string, const ActiveStep extends string>(options: ComponentConstructorOptions<TutorialPanelProps & TutorialPanelIds<Task, Step, ActiveTask, ActiveStep>>): SvelteComponent<TutorialPanelProps & TutorialPanelIds<Task, Step, ActiveTask, ActiveStep>>;
  <const Task extends string, const Step extends string, const ActiveTask extends string, const ActiveStep extends string>(internals: ComponentInternals, props: TutorialPanelProps & TutorialPanelIds<Task, Step, ActiveTask, ActiveStep>): object;
};
export default component;
