import { For, Show } from 'solid-js';
import type { StepIndicatorContract } from '@unofficial-krds/contracts';
import { owned, validateConfiguration } from '../../internal/catalog';
export type StepIndicatorProps = StepIndicatorContract;
export function StepIndicator(props: StepIndicatorProps) {
  const validate = () => { if (props.steps.length < 3 || props.steps.length > 7) throw new TypeError('StepIndicator requires three to seven steps'); };
  // Configuration errors throw from render(); the effect keeps checking later changes.
  validateConfiguration(validate);
  const current = () => props.steps.findIndex(step => step.status === 'current') + 1; return <div {...owned('step-indicator')} data-krds-mode={props.mode ?? 'sequential'}><ol {...owned('step-indicator', 'list')} aria-label="진행 단계"><For each={props.steps}>{(step, index) => <li {...owned('step-indicator', 'item', step.status)} aria-current={step.status === 'current' ? 'step' : undefined}><span {...owned('step-indicator', 'number')}>{index() + 1}</span><Show when={step.href && (props.mode === 'adaptive' || step.status === 'complete')} fallback={<span {...owned('step-indicator', 'label')}>{step.label}</span>}><a {...owned('step-indicator', 'label')} href={step.href} onClick={event => { if (props.onStepRequest) {
    event.preventDefault();
    props.onStepRequest({ id: step.id });
} }}>{step.label}</a></Show><span {...owned('step-indicator', step.status === 'complete' ? 'complete-indicator' : 'current-indicator')}>{step.status === 'complete' ? '완료' : step.status === 'current' ? '현재 단계' : '예정'}</span></li>}</For></ol><Show when={current() > 0}><p data-krds-component="step-indicator" data-krds-internal="summary">{`${props.steps.length}단계 중 ${current()}단계`}</p></Show></div>; }
