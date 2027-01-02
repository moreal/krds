<script lang="ts">
import type { Snippet } from 'svelte';
import { untrack, tick, onMount, onDestroy } from 'svelte';
import { stepProgress, type StepIndicatorContract, type StepIndicatorStep } from '@unofficial-krds/contracts';
import { owned, control, resetField, ignoredKey } from './catalog-state.svelte.js';
let p: StepIndicatorContract & { optionalAction?:Snippet<[StepIndicatorStep,StepIndicatorStep|undefined]> } = $props();
const progress=$derived(stepProgress(p));

</script>
<div {...owned('step-indicator','root')} data-krds-mode={p.mode??'sequential'}><ol {...owned('step-indicator','list')} aria-label="진행 단계">{#each progress.steps as step,i(step.id)}<li {...owned('step-indicator','item',step.status)} aria-current={step.status==='current'?'step':undefined}><span {...owned('step-indicator','number')}>{i+1}</span>{#if step.linked}<a {...owned('step-indicator','label')} href={step.href} onclick={event=>{if(!p.onStepRequest)return;event.preventDefault();p.onStepRequest({id:step.id});}}>{step.label}</a>{:else}<span {...owned('step-indicator','label')}>{step.label}</span>{/if}{#if step.optional}<span>선택</span>{#if step.status==='current'&&p.optionalAction}{@render p.optionalAction(step,p.steps[i+1])}{/if}{/if}<span {...owned('step-indicator',step.status==='complete'?'complete-indicator':'current-indicator')}>{step.status==='complete'?'완료':step.status==='current'?'현재 단계':'예정'}</span></li>{/each}</ol>{#if progress.currentNumber!==null}<p data-krds-component="step-indicator" data-krds-internal="summary">{`${p.steps.length}단계 중 ${progress.currentNumber}단계`}</p>{/if}</div>
