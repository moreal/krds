<script setup lang="ts" generic="const Id extends string, const Current extends string, const Completed extends string">
import { computed } from 'vue';
import { stepProgress, type StepIndicatorContract, type StepIndicatorIds } from '@unofficial-krds/contracts';
const p = defineProps<StepIndicatorContract & /* @vue-ignore */ StepIndicatorIds<Id, Current, Completed>>();
const progress = computed(() => stepProgress(p));
const emit = defineEmits<{
    stepRequest: [
        detail: {
            id: string;
        }
    ];
}>();
function request(id: string, event: Event) {
    if (!p.onStepRequest)
        return;
    event.preventDefault();
    emit('stepRequest', { id });
}
</script>
<template>
<div data-krds-component="step-indicator" data-krds-part="root" data-krds-state="" :data-krds-mode="mode??'sequential'">
<ol data-krds-component="step-indicator" data-krds-part="list" data-krds-state="" aria-label="진행 단계">
<li v-for="(step,index) in progress.steps" :key="step.id" data-krds-component="step-indicator" data-krds-part="item" :data-krds-state="step.status" :aria-current="step.status==='current'?'step':undefined">
<span data-krds-component="step-indicator" data-krds-part="number" data-krds-state="">{{index+1}}</span>
<a v-if="step.linked" data-krds-component="step-indicator" data-krds-part="label" data-krds-state="" :href="step.href" @click="request(step.id,$event)">{{step.label}}</a>
<span v-else data-krds-component="step-indicator" data-krds-part="label" data-krds-state="">{{step.label}}</span>
<span v-if="step.optional">선택</span>
<span data-krds-component="step-indicator" :data-krds-part="step.status==='complete'?'complete-indicator':'current-indicator'" data-krds-state="">{{step.status==='complete'?'완료':step.status==='current'?'현재 단계':'예정'}}</span>
</li>
</ol>
<p v-if="progress.currentNumber!==null" data-krds-component="step-indicator" data-krds-internal="summary">{{`${steps.length}단계 중 ${progress.currentNumber}단계`}}</p>
</div>
</template>
