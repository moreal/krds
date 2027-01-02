<script setup lang="ts" generic="const Task extends string, const Step extends string, const ActiveTask extends string, const ActiveStep extends string">
import { ref, computed, watch, nextTick, useId, onMounted } from 'vue';
import type { TutorialPanelContract, TutorialStopDetails, TutorialPanelIds } from '@unofficial-krds/contracts';
import { useOwned, restoreStop } from '../catalog-state';
import { useLayer } from '../catalog-layer';
import { restore } from '../modal/stack';
const p = withDefaults(defineProps<TutorialPanelContract & {
    startActionPresent?: boolean;
    openerId?: string;
} & /* @vue-ignore */ TutorialPanelIds<Task, Step, ActiveTask, ActiveStep>>(), { open: undefined, running: undefined, defaultOpen: undefined, defaultRunning: undefined, startActionPresent: true });
const emit = defineEmits<{
    start: [
        detail: {
            taskId: string;
            stepId: string;
        }
    ];
    openChange: [
        detail: {
            open: boolean;
        }
    ];
    taskChange: [
        detail: {
            id: string | null;
        }
    ];
    stepChange: [
        detail: {
            id: string | null;
        }
    ];
    activePanelChange: [
        detail: {
            value: 'help' | 'tutorial';
        }
    ];
    stop: [
        detail: TutorialStopDetails
    ];
}>();
const state = useOwned(() => p.open, () => p.defaultOpen, true, open => emit('openChange', { open }));
const running = useOwned(() => p.running, () => p.defaultRunning, false, () => { });
const active = useOwned(() => p.activePanel, () => p.defaultActivePanel, 'tutorial' as 'help' | 'tutorial', value => emit('activePanelChange', { value }));
const portal = ref<HTMLElement>(), dialog = ref<HTMLElement>(), opener = ref<HTMLButtonElement>();
let stopRequested = false;
onMounted(() => {
    if (p.open === undefined && p.defaultOpen === undefined)
        state.commit(!matchMedia('(max-width: 767px)').matches);
});
const layer = useLayer(state.value, portal, dialog, () => state.request(false), () => {
    if (!stopRequested)
        restore(document, opener.value ?? null, p.fallbackFocusId);
});
const id = useId();
function start() {
    if (running.value.value)
        return;
    const task = p.tasks.find(item => item.id === p.activeTaskId && item.steps.length) ?? p.tasks.find(item => item.steps.length);
    const step = task?.steps[0];
    if (!task || !step)
        return;
    running.commit(true);
    emit('start', { taskId: task.id, stepId: step.id });
}
function stop() {
    if (!running.value.value)
        return;
    stopRequested = true;
    if (!running.controlled) {
        running.commit(false);
        active.commit('tutorial');
        state.commit(true);
    }
    emit('stop', { reason: 'stop', running: false, returnTo: { panel: 'tutorial', open: true, startActionId: p.startActionId } });
    void nextTick(completeStop);
}
function completeStop() {
    if (stopRequested && !running.value.value) {
        stopRequested = false;
        void nextTick(() => restoreStop(p.startActionId, p.fallbackFocusId, opener.value));
    }
}
watch(running.value, completeStop, { flush: 'post' });
// Task view (frozen component_08_02 body state b) replaces the overview only when the host has committed a task and one of its steps.
const viewTask = computed(() => p.activeStepId != null ? p.tasks.find(x => x.id === p.activeTaskId) : undefined);
const visibleTasks = computed(() => viewTask.value ? [viewTask.value] : p.tasks);
</script>
<template>
<div data-krds-host-shell="tutorial-panel" :data-krds-state="`${state.value.value?'open':'closed'} ${running.value.value?'running':'idle'}`">
<button ref="opener" :id="openerId" type="button" data-krds-part="opener" :aria-expanded="state.value.value" @click="state.request(true)" data-krds-component="tutorial-panel" data-krds-state="">도움말</button>
<Teleport to="body" :disabled="!layer.narrow.value">
<div v-if="state.value.value" ref="portal">
<component :is="layer.narrow.value?'div':'aside'" :id="id" ref="dialog" tabindex="-1" :role="layer.narrow.value?'dialog':'complementary'" :aria-modal="layer.narrow.value?'true':undefined" :aria-labelledby="`${id}-title`" data-krds-part="root" data-krds-component="tutorial-panel" :data-krds-layout="layer.narrow.value?'narrow-modal':'desktop'" :data-krds-state="`${state.value.value?'open':'closed'} ${running.value.value?'running':'idle'}`">
<div data-krds-part="header" data-krds-component="tutorial-panel" data-krds-state="">
<h2 :id="`${id}-title`" data-krds-part="title" data-krds-component="tutorial-panel" data-krds-state="">따라하기</h2>
<button type="button" data-krds-part="close" @click="state.request(false)" data-krds-component="tutorial-panel" data-krds-state="">도움말 접어두기</button>
</div>
<div role="tablist" aria-label="지원 패널" data-krds-part="tabs" data-krds-component="tutorial-panel" data-krds-state="">
<button :id="`${id}-help-tab`" role="tab" type="button" data-krds-component="tutorial-panel" data-krds-part="tab" :data-krds-state="active.value.value==='help'?'selected':''" :aria-controls="`${id}-help`" :aria-selected="active.value.value==='help'" @click="active.request('help')">도움</button>
<button :id="`${id}-tutorial-tab`" role="tab" type="button" data-krds-component="tutorial-panel" data-krds-part="tab" :data-krds-state="active.value.value==='tutorial'?'selected':''" :aria-controls="`${id}-tutorial`" :aria-selected="active.value.value==='tutorial'" @click="active.request('tutorial')">따라하기</button>
</div>
<section :id="`${id}-help`" role="tabpanel" :aria-labelledby="`${id}-help-tab`" :hidden="active.value.value!=='help'">
<slot name="help">
<p>도움말을 확인하세요.</p>
</slot>
</section>
<section :id="`${id}-tutorial`" role="tabpanel" :aria-labelledby="`${id}-tutorial-tab`" :hidden="active.value.value!=='tutorial'">
<button v-if="startActionPresent!==false" :id="startActionId" type="button" data-krds-component="tutorial-panel" data-krds-part="start" data-krds-state="" :disabled="running.value.value||!tasks.some(task=>task.steps.length)" @click="start">따라하기 시작</button>
<button v-if="viewTask" type="button" data-krds-part="back" @click="emit('taskChange',{id:null})" data-krds-component="tutorial-panel" data-krds-state="">이전으로 돌아가기</button>
<ul data-krds-part="task-list" data-krds-component="tutorial-panel" data-krds-state="">
<li v-for="item in visibleTasks" :key="item.id" data-krds-part="task" data-krds-component="tutorial-panel" data-krds-state="">
<details :open="item.id===activeTaskId">
<summary data-krds-component="tutorial-panel" data-krds-part="task-toggle" data-krds-state="">{{item.title}}</summary>
<ol data-krds-part="step-list" data-krds-component="tutorial-panel" data-krds-state="">
<li v-for="step in item.steps" :key="step.id" :data-krds-state="activeStepId===step.id?'active-step':''">
<button type="button" data-krds-component="tutorial-panel" data-krds-part="step" :data-krds-state="activeStepId===step.id?'current':''" :aria-current="activeStepId===step.id?'step':undefined" @click="emit('taskChange',{id:item.id});emit('stepChange',{id:step.id})">{{step.title}}</button>
<p>{{step.instruction}}</p>
</li>
</ol>
</details>
</li>
</ul>
</section>
<button v-if="running.value.value" type="button" data-krds-part="stop" @click="stop" data-krds-component="tutorial-panel" data-krds-state="">그만 따라하기</button>
</component>
</div>
</Teleport>
</div>
</template>
