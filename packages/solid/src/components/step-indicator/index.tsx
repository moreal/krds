import { createMemo, For, Show } from 'solid-js';
import { stepProgress, type StepIndicatorContract, type StepIndicatorIds } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';
export type StepIndicatorProps = StepIndicatorContract;
export function StepIndicator<const Id extends string, const Current extends string, const Completed extends string>(props: StepIndicatorProps & StepIndicatorIds<Id, Current, Completed>) {
  validateConfiguration(() => { stepProgress(props); });
  const progress = createMemo(() => stepProgress(props)); return <div {...owned('step-indicator')} data-krds-mode={props.mode ?? 'sequential'}><ol {...owned('step-indicator', 'list')} aria-label="진행 단계"><For each={progress().steps}>{(step, index) => <li {...owned('step-indicator', 'item', step.status)} aria-current={step.status === 'current' ? 'step' : undefined}><span {...owned('step-indicator', 'number')}>{index() + 1}</span><Show when={step.linked} fallback={<span {...owned('step-indicator', 'label')}>{step.label}</span>}><a {...owned('step-indicator', 'label')} href={step.href} onClick={event => { if (props.onStepRequest) {
    event.preventDefault();
    props.onStepRequest({ id: step.id });
} }}>{step.label}</a></Show><Show when={step.optional}><span>선택</span></Show><span {...owned('step-indicator', step.status === 'complete' ? 'complete-indicator' : 'current-indicator')}>{step.status === 'complete' ? '완료' : step.status === 'current' ? '현재 단계' : '예정'}</span></li>}</For></ol><Show when={progress().currentNumber !== null}><p data-krds-component="step-indicator" data-krds-internal="summary">{`${props.steps.length}단계 중 ${progress().currentNumber}단계`}</p></Show></div>; }
