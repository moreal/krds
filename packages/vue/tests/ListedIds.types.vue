<script setup lang="ts">
import { Accordion, CoachMark, HelpPanel, InPageNavigation, LanguageSwitcher, MainMenu, NativeSelect, PageFrame, RadioGroup, Resize, SideNavigation, StepIndicator, StructuredList, TabBar, Table, Tabs, Tag, TutorialPanel } from '../src/index';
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
</script>
<template>
  <Tabs label="탭" :items="tabs" default-value="a" />
  <Tabs label="탭" :items="tabs" :default-value="loaded" />
  <Tabs label="탭" :items="tabs" />
  <!-- @vue-expect-error -->
  <Tabs label="탭" :items="tabs" default-value="z" />
  <NativeSelect label="선택" :options="options" default-value="a" />
  <NativeSelect label="선택" :options="options" default-value="" />
  <NativeSelect label="선택" :options="options" :default-value="loaded" />
  <!-- @vue-expect-error -->
  <NativeSelect label="선택" :options="options" default-value="z" />
  <RadioGroup label="선택" :options="options" default-value="a" />
  <RadioGroup label="선택" :options="options" :default-value="null" />
  <RadioGroup label="선택" :options="options" :default-value="loaded" />
  <!-- @vue-expect-error -->
  <RadioGroup label="선택" :options="options" default-value="z" />
  <Table caption="표" :columns="columns" :rows="[]" row-header-column-id="a" />
  <Table caption="표" :columns="columns" :rows="[]" :sort="{ columnId: 'b', direction: 'ascending' }" />
  <Table caption="표" :columns="columns" :rows="[]" :row-header-column-id="loaded" />
  <!-- @vue-expect-error -->
  <Table caption="표" :columns="columns" :rows="[]" row-header-column-id="z" />
  <!-- @vue-expect-error -->
  <Table caption="표" :columns="columns" :rows="[]" :sort="{ columnId: 'z', direction: 'ascending' }" />
  <Accordion :items="sections" :default-open-ids="['a', 'b']" />
  <Accordion :items="sections" :default-open-ids="[loaded]" />
  <!-- @vue-expect-error -->
  <Accordion :items="sections" :default-open-ids="['a', 'z']" />
  <MainMenu :items="navigation" current-id="child" default-expanded-id="parent" />
  <MainMenu :items="navigation" :default-expanded-id="null" />
  <MainMenu :items="navigation" :current-id="loaded" />
  <!-- @vue-expect-error -->
  <MainMenu :items="navigation" current-id="z" />
  <!-- @vue-expect-error -->
  <MainMenu :items="navigation" default-expanded-id="z" />
  <PageFrame :government-service="false" :header="{ home, utilityItems: [], mainNavigation: navigation, currentId: 'child' }">본문</PageFrame>
  <PageFrame :government-service="false" :header="{ home, utilityItems: [], mainNavigation: navigation, currentId: loaded }">본문</PageFrame>
  <!-- @vue-expect-error -->
  <PageFrame :government-service="false" :header="{ home, utilityItems: [], mainNavigation: navigation, currentId: 'z' }">본문</PageFrame>
  <SideNavigation :items="navigation" current-id="child" :default-expanded-ids="['parent']" />
  <SideNavigation :items="navigation" :current-id="loaded" :default-expanded-ids="[loaded]" />
  <!-- @vue-expect-error -->
  <SideNavigation :items="navigation" current-id="z" />
  <!-- @vue-expect-error -->
  <SideNavigation :items="navigation" :default-expanded-ids="['z']" />
  <InPageNavigation :sections="headings" @active-change="listen" active-id="child" />
  <InPageNavigation :sections="headings" @active-change="listen" :active-id="loaded" />
  <!-- @vue-expect-error -->
  <InPageNavigation :sections="headings" @active-change="listen" active-id="z" />
  <HelpPanel :topics="topics" default-selected-topic-id="a" />
  <HelpPanel :topics="topics" :default-selected-topic-id="null" />
  <HelpPanel :topics="topics" :default-selected-topic-id="loaded" />
  <!-- @vue-expect-error -->
  <HelpPanel :topics="topics" default-selected-topic-id="z" />
  <TutorialPanel v-bind="tutorial" :tasks="tasks" active-task-id="task" active-step-id="step" />
  <TutorialPanel v-bind="tutorial" :tasks="tasks" :active-task-id="loaded" :active-step-id="null" />
  <!-- @vue-expect-error -->
  <TutorialPanel v-bind="tutorial" :tasks="tasks" active-task-id="z" :active-step-id="null" />
  <!-- @vue-expect-error -->
  <TutorialPanel v-bind="tutorial" :tasks="tasks" active-task-id="task" active-step-id="z" />
  <CoachMark :steps="steps" start-action-id="start" default-step-id="step" />
  <CoachMark :steps="steps" start-action-id="start" :default-step-id="loaded" />
  <!-- @vue-expect-error -->
  <CoachMark :steps="steps" start-action-id="start" default-step-id="z" />
  <Tag :items="tags" mode="toggle" @selection-change="listen" :selected-ids="['a']" />
  <Tag :items="tags" mode="toggle" @selection-change="listen" :selected-ids="[loaded]" />
  <!-- @vue-expect-error -->
  <Tag :items="tags" mode="toggle" @selection-change="listen" :selected-ids="['z']" />
  <Resize default-value="110" />
  <Resize :levels="levels" default-value="a" />
  <Resize :levels="levels" :default-value="loaded" />
  <!-- @vue-expect-error -->
  <Resize default-value="a" />
  <!-- @vue-expect-error -->
  <Resize :levels="levels" default-value="110" />
  <TabBar :items="bar" current-id="a" />
  <TabBar :items="bar" :current-id="loaded" />
  <!-- @vue-expect-error -->
  <TabBar :items="bar" current-id="z" />
  <LanguageSwitcher :options="languages" current-locale="ko" />
  <LanguageSwitcher :options="languages" :current-locale="loaded" />
  <!-- @vue-expect-error -->
  <LanguageSwitcher :options="languages" current-locale="z" />
  <StructuredList :columns="fields" :items="records" :selection="{ ids: ['a'], onChange: listen }" />
  <StructuredList :columns="fields" :items="records" :selection="{ ids: [loaded], onChange: listen }" />
  <StructuredList :columns="fields" :items="[{ id: 'a', title: '', metadata: { agency: '', period: null } }]" />
  <StructuredList :columns="fields" :items="loadedRecords" />
  <StructuredList :columns="loadedFields" :items="records" />
  <StructuredList :columns="[]" :items="[{ id: 'a', title: '', metadata: {} }]" />
  <StepIndicator :steps="stages" current-id="b" />
  <StepIndicator :steps="stages" :current-id="null" />
  <StepIndicator :steps="stages" :current-id="loaded" />
  <StepIndicator :steps="[{ id: 'a', label: '' }, { id: 'b', label: '' }, { id: 'c', label: '' }]" current-id="b" />
  <StepIndicator mode="adaptive" :steps="stages" current-id="b" :completed-ids="['a', 'c']" />
  <StepIndicator mode="adaptive" :steps="stages" current-id="b" :completed-ids="[loaded]" />
  <StepIndicator mode="adaptive" :steps="stages" :current-id="null" />
  <!-- @vue-expect-error -->
  <StructuredList :columns="fields" :items="records" :selection="{ ids: ['z'], onChange: listen }" />
  <!-- @vue-expect-error -->
  <StructuredList :columns="fields" :items="[{ id: 'a', title: '', metadata: { agency: '' } }]" />
  <!-- @vue-expect-error -->
  <StructuredList :columns="fields" :items="[{ id: 'a', title: '', metadata: { agency: '', period: null, phone: '' } }]" />
  <!-- @vue-expect-error -->
  <StructuredList :columns="fields" :items="recordsWithUnknownColumn" />
  <!-- @vue-expect-error -->
  <StepIndicator :steps="stages" current-id="z" />
  <!-- @vue-expect-error -->
  <StepIndicator :steps="[{ id: 'a', label: '' }, { id: 'b', label: '' }]" current-id="b" />
  <!-- @vue-expect-error -->
  <StepIndicator :steps="stages" current-id="b" :completed-ids="['a']" />
  <!-- @vue-expect-error -->
  <StepIndicator mode="adaptive" :steps="stages" current-id="b" />
  <!-- @vue-expect-error -->
  <StepIndicator mode="adaptive" :steps="stages" current-id="b" :completed-ids="['z']" />
  <!-- @vue-expect-error -->
  <StepIndicator mode="adaptive" :steps="stages" :current-id="null" :completed-ids="['a']" />
</template>
