import { Accordion, CoachMark, HelpPanel, InPageNavigation, LanguageSwitcher, MainMenu, NativeSelect, PageFrame, RadioGroup, Resize, SideNavigation, StepIndicator, StructuredList, TabBar, Table, Tabs, Tag, TutorialPanel } from '../src/lib/index.js';
import type { Snippet } from 'svelte';

declare const children: Snippet;
declare const target: HTMLElement;
declare const loaded: string;
declare const listen: () => void;
const tabs = [{ value: 'a', label: '', content: '' }, { value: 'b', label: '', content: '' }] as const;
const options = [{ value: 'a', label: '' }, { value: 'b', label: '' }] as const;
const columns = [{ id: 'a', label: '', kind: 'text' }, { id: 'b', label: '', kind: 'number' }] as const;
const sections = [{ id: 'a', title: '', content: '' }, { id: 'b', title: '', content: '' }] as const;
const navigation = [{ id: 'parent', label: '', children: [{ id: 'child', label: '', href: '/' }] }] as const;
const home = { label: '', href: '/', logo: { src: '', alt: '' } };
const headings = [{ id: 'parent', label: '', children: [{ id: 'child', label: '' }] }] as const;
const topics = [{ id: 'a', title: '', content: '', relatedLinks: [] }] as const;
const steps = [{ id: 'step', title: '', targetId: '', insertionBoundaryId: '', instruction: '' }] as const;
const tasks = [{ id: 'task', title: '', steps }] as const;
const tags = [{ id: 'a', label: '' }] as const;
const levels = [{ id: 'a', label: '', percent: 100 }] as const;
const bar = [{ id: 'a', label: '', href: '/', icon: 'home' }] as const;
const languages = [{ locale: 'ko', nativeLabel: '', translatedLabel: '', href: '/' }] as const;
const records = [{ id: 'a', title: '', metadata: { agency: '', period: null } }] as const;
const recordsWithUnknownColumn = [{ id: 'a', title: '', metadata: { agency: '', period: null, phone: '' } }] as const;
const fields = [{ id: 'agency', label: '' }, { id: 'period', label: '' }] as const;
declare const loadedRecords: readonly { id: string; title: string; metadata: Readonly<Record<string, string | null>> }[];
declare const loadedFields: readonly { id: string; label: string }[];
const stages = [{ id: 'a', label: '' }, { id: 'b', label: '' }, { id: 'c', label: '' }] as const;
const tutorial = { startActionId: 'start', onTaskChange: listen, onStepChange: listen };

export const listed = () => [
  new Tabs({ target, props: { label: '탭', items: tabs, defaultValue: 'a' } }),
  new Tabs({ target, props: { label: '탭', items: tabs, defaultValue: loaded } }),
  new Tabs({ target, props: { label: '탭', items: tabs } }),
  new NativeSelect({ target, props: { label: '선택', options: options, defaultValue: 'a' } }),
  new NativeSelect({ target, props: { label: '선택', options: options, defaultValue: '' } }),
  new NativeSelect({ target, props: { label: '선택', options: options, defaultValue: loaded } }),
  new RadioGroup({ target, props: { label: '선택', options: options, defaultValue: 'a' } }),
  new RadioGroup({ target, props: { label: '선택', options: options, defaultValue: null } }),
  new RadioGroup({ target, props: { label: '선택', options: options, defaultValue: loaded } }),
  new Table({ target, props: { caption: '표', columns: columns, rows: [], rowHeaderColumnId: 'a' } }),
  new Table({ target, props: { caption: '표', columns: columns, rows: [], sort: { columnId: 'b', direction: 'ascending' } } }),
  new Table({ target, props: { caption: '표', columns: columns, rows: [], rowHeaderColumnId: loaded } }),
  new Accordion({ target, props: { items: sections, defaultOpenIds: ['a', 'b'] } }),
  new Accordion({ target, props: { items: sections, defaultOpenIds: [loaded] } }),
  new MainMenu({ target, props: { items: navigation, currentId: 'child', defaultExpandedId: 'parent' } }),
  new MainMenu({ target, props: { items: navigation, defaultExpandedId: null } }),
  new MainMenu({ target, props: { items: navigation, currentId: loaded } }),
  new PageFrame({ target, props: { governmentService: false, children, header: { home, utilityItems: [], mainNavigation: navigation, currentId: 'child' } } }),
  new PageFrame({ target, props: { governmentService: false, children, header: { home, utilityItems: [], mainNavigation: navigation, currentId: loaded } } }),
  new SideNavigation({ target, props: { items: navigation, currentId: 'child', defaultExpandedIds: ['parent'] } }),
  new SideNavigation({ target, props: { items: navigation, currentId: loaded, defaultExpandedIds: [loaded] } }),
  new InPageNavigation({ target, props: { sections: headings, onActiveChange: listen, activeId: 'child' } }),
  new InPageNavigation({ target, props: { sections: headings, onActiveChange: listen, activeId: loaded } }),
  new HelpPanel({ target, props: { topics: topics, defaultSelectedTopicId: 'a' } }),
  new HelpPanel({ target, props: { topics: topics, defaultSelectedTopicId: null } }),
  new HelpPanel({ target, props: { topics: topics, defaultSelectedTopicId: loaded } }),
  new TutorialPanel({ target, props: { ...tutorial, tasks: tasks, activeTaskId: 'task', activeStepId: 'step' } }),
  new TutorialPanel({ target, props: { ...tutorial, tasks: tasks, activeTaskId: loaded, activeStepId: null } }),
  new CoachMark({ target, props: { steps: steps, startActionId: 'start', defaultStepId: 'step' } }),
  new CoachMark({ target, props: { steps: steps, startActionId: 'start', defaultStepId: loaded } }),
  new Tag({ target, props: { items: tags, mode: 'toggle', onSelectionChange: listen, selectedIds: ['a'] } }),
  new Tag({ target, props: { items: tags, mode: 'toggle', onSelectionChange: listen, selectedIds: [loaded] } }),
  new Resize({ target, props: { defaultValue: '110' } }),
  new Resize({ target, props: { levels: levels, defaultValue: 'a' } }),
  new Resize({ target, props: { levels: levels, defaultValue: loaded } }),
  new TabBar({ target, props: { items: bar, currentId: 'a' } }),
  new TabBar({ target, props: { items: bar, currentId: loaded } }),
  new LanguageSwitcher({ target, props: { options: languages, currentLocale: 'ko' } }),
  new LanguageSwitcher({ target, props: { options: languages, currentLocale: loaded } }),
  new StructuredList({ target, props: { columns: fields, items: records, selection: { ids: ['a'], onChange: listen } } }),
  new StructuredList({ target, props: { columns: fields, items: records, selection: { ids: [loaded], onChange: listen } } }),
  new StructuredList({ target, props: { columns: fields, items: [{ id: 'a', title: '', metadata: { agency: '', period: null } }] } }),
  new StructuredList({ target, props: { columns: fields, items: loadedRecords } }),
  new StructuredList({ target, props: { columns: loadedFields, items: records } }),
  new StructuredList({ target, props: { columns: [], items: [{ id: 'a', title: '', metadata: {} }] } }),
  new StepIndicator({ target, props: { steps: stages, currentId: 'b' } }),
  new StepIndicator({ target, props: { steps: stages, currentId: null } }),
  new StepIndicator({ target, props: { steps: stages, currentId: loaded } }),
  new StepIndicator({ target, props: { steps: [{ id: 'a', label: '' }, { id: 'b', label: '' }, { id: 'c', label: '' }], currentId: 'b' } }),
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: 'b', completedIds: ['a', 'c'] } }),
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: 'b', completedIds: [loaded] } }),
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: null } }),
];
export const unlisted = () => [
  // @ts-expect-error
  new Tabs({ target, props: { label: '탭', items: tabs, defaultValue: 'z' } }),
  // @ts-expect-error
  new NativeSelect({ target, props: { label: '선택', options: options, defaultValue: 'z' } }),
  // @ts-expect-error
  new RadioGroup({ target, props: { label: '선택', options: options, defaultValue: 'z' } }),
  // @ts-expect-error
  new Table({ target, props: { caption: '표', columns: columns, rows: [], rowHeaderColumnId: 'z' } }),
  // @ts-expect-error
  new Table({ target, props: { caption: '표', columns: columns, rows: [], sort: { columnId: 'z', direction: 'ascending' } } }),
  // @ts-expect-error
  new Accordion({ target, props: { items: sections, defaultOpenIds: ['a', 'z'] } }),
  // @ts-expect-error
  new MainMenu({ target, props: { items: navigation, currentId: 'z' } }),
  // @ts-expect-error
  new MainMenu({ target, props: { items: navigation, defaultExpandedId: 'z' } }),
  // @ts-expect-error
  new PageFrame({ target, props: { governmentService: false, children, header: { home, utilityItems: [], mainNavigation: navigation, currentId: 'z' } } }),
  // @ts-expect-error
  new SideNavigation({ target, props: { items: navigation, currentId: 'z' } }),
  // @ts-expect-error
  new SideNavigation({ target, props: { items: navigation, defaultExpandedIds: ['z'] } }),
  // @ts-expect-error
  new InPageNavigation({ target, props: { sections: headings, onActiveChange: listen, activeId: 'z' } }),
  // @ts-expect-error
  new HelpPanel({ target, props: { topics: topics, defaultSelectedTopicId: 'z' } }),
  // @ts-expect-error
  new TutorialPanel({ target, props: { ...tutorial, tasks: tasks, activeTaskId: 'z', activeStepId: null } }),
  // @ts-expect-error
  new TutorialPanel({ target, props: { ...tutorial, tasks: tasks, activeTaskId: 'task', activeStepId: 'z' } }),
  // @ts-expect-error
  new CoachMark({ target, props: { steps: steps, startActionId: 'start', defaultStepId: 'z' } }),
  // @ts-expect-error
  new Tag({ target, props: { items: tags, mode: 'toggle', onSelectionChange: listen, selectedIds: ['z'] } }),
  // @ts-expect-error
  new Resize({ target, props: { defaultValue: 'a' } }),
  // @ts-expect-error
  new Resize({ target, props: { levels: levels, defaultValue: '110' } }),
  // @ts-expect-error
  new TabBar({ target, props: { items: bar, currentId: 'z' } }),
  // @ts-expect-error
  new LanguageSwitcher({ target, props: { options: languages, currentLocale: 'z' } }),
  // @ts-expect-error
  new StructuredList({ target, props: { columns: fields, items: records, selection: { ids: ['z'], onChange: listen } } }),
  // @ts-expect-error
  new StructuredList({ target, props: { columns: fields, items: [{ id: 'a', title: '', metadata: { agency: '' } }] } }),
  // @ts-expect-error
  new StructuredList({ target, props: { columns: fields, items: [{ id: 'a', title: '', metadata: { agency: '', period: null, phone: '' } }] } }),
  // @ts-expect-error
  new StructuredList({ target, props: { columns: fields, items: recordsWithUnknownColumn } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { steps: stages, currentId: 'z' } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { steps: [{ id: 'a', label: '' }, { id: 'b', label: '' }], currentId: 'b' } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { steps: stages, currentId: 'b', completedIds: ['a'] } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: 'b' } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: 'b', completedIds: ['z'] } }),
  // @ts-expect-error
  new StepIndicator({ target, props: { mode: 'adaptive', steps: stages, currentId: null, completedIds: ['a'] } }),
];
