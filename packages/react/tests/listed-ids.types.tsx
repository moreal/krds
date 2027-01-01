import { Accordion, CoachMark, HelpPanel, InPageNavigation, LanguageSwitcher, MainMenu, NativeSelect, PageFrame, RadioGroup, Resize, SideNavigation, StructuredList, TabBar, Table, Tabs, Tag, TutorialPanel } from '../src/index.js';

declare const loaded: string;
declare const listen: () => void;
const tabs = [{ value: 'a', label: '', panel: '' }, { value: 'b', label: '', panel: '' }] as const;
const options = [{ value: 'a', label: '' }, { value: 'b', label: '' }] as const;
const columns = [{ id: 'a', label: '', kind: 'text' }, { id: 'b', label: '', kind: 'number' }] as const;
const sections = [{ id: 'a', title: '', content: '' }, { id: 'b', title: '', content: '' }] as const;
const navigation = [{ id: 'parent', label: '', children: [{ id: 'child', label: '', href: '/' }] }] as const;
const home = { label: '', href: '/', logo: { src: '', alt: '' } };
const headings = [{ id: 'parent', label: '', children: [{ id: 'child', label: '' }] }] as const;
const topics = [{ id: 'a', title: '', content: '', relatedLinks: [] }] as const;
const steps = [{ id: 'step', title: '', targetId: '', instruction: '' }] as const;
const tasks = [{ id: 'task', title: '', steps }] as const;
const tags = [{ id: 'a', label: '' }] as const;
const levels = [{ id: 'a', label: '', percent: 100 }] as const;
const bar = [{ id: 'a', label: '', href: '/', icon: 'home' }] as const;
const languages = [{ locale: 'ko', nativeLabel: '', translatedLabel: '', href: '/' }] as const;
const records = [{ id: 'a', title: '', metadata: [] }] as const;
const tutorial = { startActionId: 'start', onTaskChange: listen, onStepChange: listen };

export const inline = <Tabs label="탭" items={[{ value: 'a', label: '', panel: '' }, { value: 'b', label: '', panel: '' }]} defaultValue="b" />;
// @ts-expect-error
export const inlineUnlisted = <Tabs label="탭" items={[{ value: 'a', label: '', panel: '' }]} defaultValue="b" />;

export const listed = [
  <Tabs label="탭" items={tabs} defaultValue="a" />,
  <Tabs label="탭" items={tabs} defaultValue={loaded} />,
  <Tabs label="탭" items={tabs} />,
  <NativeSelect label="선택" options={options} defaultValue="a" />,
  <NativeSelect label="선택" options={options} defaultValue="" />,
  <NativeSelect label="선택" options={options} defaultValue={loaded} />,
  <RadioGroup label="선택" options={options} defaultValue="a" />,
  <RadioGroup label="선택" options={options} defaultValue={null} />,
  <RadioGroup label="선택" options={options} defaultValue={loaded} />,
  <Table caption="표" columns={columns} rows={[]} rowHeaderColumnId="a" />,
  <Table caption="표" columns={columns} rows={[]} sort={{ columnId: 'b', direction: 'ascending' }} />,
  <Table caption="표" columns={columns} rows={[]} rowHeaderColumnId={loaded} />,
  <Accordion items={sections} defaultOpenIds={['a', 'b']} />,
  <Accordion items={sections} defaultOpenIds={[loaded]} />,
  <MainMenu items={navigation} currentId="child" defaultExpandedId="parent" />,
  <MainMenu items={navigation} defaultExpandedId={null} />,
  <MainMenu items={navigation} currentId={loaded} />,
  <PageFrame governmentService={false} header={{ home, utilityItems: [], mainNavigation: navigation, currentId: 'child' }}>본문</PageFrame>,
  <PageFrame governmentService={false} header={{ home, utilityItems: [], mainNavigation: navigation, currentId: loaded }}>본문</PageFrame>,
  <SideNavigation items={navigation} currentId="child" defaultExpandedIds={['parent']} />,
  <SideNavigation items={navigation} currentId={loaded} defaultExpandedIds={[loaded]} />,
  <InPageNavigation sections={headings} onActiveChange={listen} activeId="child" />,
  <InPageNavigation sections={headings} onActiveChange={listen} activeId={loaded} />,
  <HelpPanel topics={topics} defaultSelectedTopicId="a" />,
  <HelpPanel topics={topics} defaultSelectedTopicId={null} />,
  <HelpPanel topics={topics} defaultSelectedTopicId={loaded} />,
  <TutorialPanel {...tutorial} tasks={tasks} activeTaskId="task" activeStepId="step" />,
  <TutorialPanel {...tutorial} tasks={tasks} activeTaskId={loaded} activeStepId={null} />,
  <CoachMark steps={steps} boundaries={[]} startActionId="start" defaultStepId="step" />,
  <CoachMark steps={steps} boundaries={[]} startActionId="start" defaultStepId={loaded} />,
  <Tag items={tags} mode="toggle" onSelectionChange={listen} selectedIds={['a']} />,
  <Tag items={tags} mode="toggle" onSelectionChange={listen} selectedIds={[loaded]} />,
  <Resize defaultValue="110" />,
  <Resize levels={levels} defaultValue="a" />,
  <Resize levels={levels} defaultValue={loaded} />,
  <TabBar items={bar} currentId="a" />,
  <TabBar items={bar} currentId={loaded} />,
  <LanguageSwitcher options={languages} currentLocale="ko" />,
  <LanguageSwitcher options={languages} currentLocale={loaded} />,
  <StructuredList items={records} selection={{ ids: ['a'], onChange: listen }} />,
  <StructuredList items={records} selection={{ ids: [loaded], onChange: listen }} />,
];

export const unlisted = [
  // @ts-expect-error
  <Tabs label="탭" items={tabs} defaultValue="z" />,
  // @ts-expect-error
  <NativeSelect label="선택" options={options} defaultValue="z" />,
  // @ts-expect-error
  <RadioGroup label="선택" options={options} defaultValue="z" />,
  // @ts-expect-error
  <Table caption="표" columns={columns} rows={[]} rowHeaderColumnId="z" />,
  // @ts-expect-error
  <Table caption="표" columns={columns} rows={[]} sort={{ columnId: 'z', direction: 'ascending' }} />,
  // @ts-expect-error
  <Accordion items={sections} defaultOpenIds={['a', 'z']} />,
  // @ts-expect-error
  <MainMenu items={navigation} currentId="z" />,
  // @ts-expect-error
  <MainMenu items={navigation} defaultExpandedId="z" />,
  // @ts-expect-error
  <PageFrame governmentService={false} header={{ home, utilityItems: [], mainNavigation: navigation, currentId: 'z' }}>본문</PageFrame>,
  // @ts-expect-error
  <SideNavigation items={navigation} currentId="z" />,
  // @ts-expect-error
  <SideNavigation items={navigation} defaultExpandedIds={['z']} />,
  // @ts-expect-error
  <InPageNavigation sections={headings} onActiveChange={listen} activeId="z" />,
  // @ts-expect-error
  <HelpPanel topics={topics} defaultSelectedTopicId="z" />,
  // @ts-expect-error
  <TutorialPanel {...tutorial} tasks={tasks} activeTaskId="z" activeStepId={null} />,
  // @ts-expect-error
  <TutorialPanel {...tutorial} tasks={tasks} activeTaskId="task" activeStepId="z" />,
  // @ts-expect-error
  <CoachMark steps={steps} boundaries={[]} startActionId="start" defaultStepId="z" />,
  // @ts-expect-error
  <Tag items={tags} mode="toggle" onSelectionChange={listen} selectedIds={['z']} />,
  // @ts-expect-error
  <Resize defaultValue="a" />,
  // @ts-expect-error
  <Resize levels={levels} defaultValue="110" />,
  // @ts-expect-error
  <TabBar items={bar} currentId="z" />,
  // @ts-expect-error
  <LanguageSwitcher options={languages} currentLocale="z" />,
  // @ts-expect-error
  <StructuredList items={records} selection={{ ids: ['z'], onChange: listen }} />,
];
