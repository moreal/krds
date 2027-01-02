import type { AccordionContract, CoachMarkStep, HelpTopic, InPageSection, LanguageOption, NavigationItem, NonEmptyList, OneToFive, ResizeLevel, StepIndicatorStep, StructuredListColumn, StructuredListItem, TabBarItem, TableColumn, TagItem, ThreeToSeven, TutorialPanelContract, TutorialStep } from './full-catalog.js';
import type { SelectOption } from './types.js';

type Listed<Id extends string, Used extends string> = [Used] extends [Id] ? Used : string extends Used ? Used : NoInfer<Id>;
type NavigationNode<Id extends string> = NavigationItem & { id: Id; children?: readonly NavigationNode<Id>[]; };
type SectionNode<Id extends string> = InPageSection & { id: Id; children?: readonly SectionNode<Id>[]; };
type ColumnValues<Column extends string, Key extends string> = { readonly [K in Key]?: string | null } & (string extends Key ? unknown : Readonly<Record<NoInfer<Column>, string | null>> & { readonly [K in Exclude<Key, Column>]?: never });

/** The `…Ids` types accept an ID written in code only when the list names it. An ID or a list typed `string` is accepted and checked at run time. */
export type TabsIds<Item, Id extends string, Used extends string> = { items: readonly (Item & { value: Id; })[]; value?: Listed<Id, Used>; defaultValue?: Listed<Id, Used>; };
export type NativeSelectIds<Id extends string, Used extends string> = { options: readonly (SelectOption & { value: Id; })[]; value?: Listed<Id | '', Used>; defaultValue?: Listed<Id | '', Used>; };
export type RadioGroupIds<Id extends string, Used extends string> = { options: readonly (SelectOption & { value: Id; id?: string; })[]; value?: Listed<Id, Used> | null; defaultValue?: Listed<Id, Used> | null; };
export type TableIds<Id extends string, Header extends string, Sorted extends string> = { columns: readonly (TableColumn & { id: Id; })[]; rowHeaderColumnId?: Listed<Id, Header>; sort?: { columnId: Listed<Id, Sorted>; direction: 'ascending' | 'descending'; }; };
export type AccordionIds<Id extends string, Used extends string> = { items: readonly (AccordionContract['items'][number] & { id: Id; })[]; openIds?: readonly Listed<Id, Used>[]; defaultOpenIds?: readonly Listed<Id, Used>[]; };
export type MainMenuIds<Id extends string, Current extends string, Expanded extends string> = { items: readonly NavigationNode<Id>[]; currentId?: Listed<Id, Current>; expandedId?: Listed<Id, Expanded> | null; defaultExpandedId?: Listed<Id, Expanded> | null; };
export type HeaderIds<Id extends string, Current extends string> = { mainNavigation: readonly NavigationNode<Id>[]; currentId?: Listed<Id, Current>; };
export type SideNavigationIds<Id extends string, Current extends string, Expanded extends string> = { items: readonly NavigationNode<Id>[]; currentId?: Listed<Id, Current>; expandedIds?: readonly Listed<Id, Expanded>[]; defaultExpandedIds?: readonly Listed<Id, Expanded>[]; };
export type InPageNavigationIds<Id extends string, Active extends string> = { sections: readonly SectionNode<Id>[]; activeId?: Listed<Id, Active>; };
export type HelpPanelIds<Id extends string, Used extends string> = { topics: readonly (HelpTopic & { id: Id; })[]; selectedTopicId?: Listed<Id, Used> | null; defaultSelectedTopicId?: Listed<Id, Used> | null; };
export type TutorialPanelIds<Task extends string, Step extends string, ActiveTask extends string, ActiveStep extends string> = { tasks: readonly (TutorialPanelContract['tasks'][number] & { id: Task; steps: readonly (TutorialStep & { id: Step; })[]; })[]; activeTaskId: Listed<Task, ActiveTask> | null; activeStepId: Listed<Step, ActiveStep> | null; };
export type CoachMarkIds<Id extends string, Used extends string> = { steps: NonEmptyList<CoachMarkStep & { id: Id; }>; stepId?: Listed<Id, Used>; defaultStepId?: Listed<Id, Used>; };
export type TagIds<Id extends string, Used extends string> = { items: readonly (TagItem & { id: Id; })[]; selectedIds?: readonly Listed<Id, Used>[]; };
export type ResizeIds<Id extends string, Used extends string> = { levels?: never; value?: Listed<'90' | '100' | '110' | '130' | '150', Used>; defaultValue?: Listed<'90' | '100' | '110' | '130' | '150', Used>; } | { levels: OneToFive<ResizeLevel & { id: Id; }>; value?: Listed<Id, Used>; defaultValue?: Listed<Id, Used>; };
export type TabBarIds<Id extends string, Current extends string> = { items: OneToFive<TabBarItem & { id: Id; }>; currentId: Listed<Id, Current>; };
export type LanguageSwitcherIds<Locale extends string, Current extends string> = { options: readonly (LanguageOption & { locale: Locale; })[]; currentLocale: Listed<Locale, Current>; };
export type StructuredListIds<Id extends string, Selected extends string, Column extends string, Key extends string> = { columns: readonly (StructuredListColumn & { id: Column; })[]; items: readonly (StructuredListItem & { id: Id; metadata: ColumnValues<Column, Key>; })[]; selection?: { ids: readonly Listed<Id, Selected>[]; onChange: unknown; }; };
export type StepIndicatorIds<Id extends string, Current extends string, Completed extends string> = { steps: ThreeToSeven<StepIndicatorStep & { id: Id; }>; currentId: Listed<Id, Current> | null; completedIds?: readonly Listed<Id, Completed>[]; };
