import type { ReactElement } from 'react';
import { stepProgress, type StepIndicatorContract, type StepIndicatorIds } from '@unofficial-krds/contracts';
import { part } from '../../catalog-utils.js';
export type StepIndicatorProps = StepIndicatorContract;
export function StepIndicator<const Id extends string, const Current extends string, const Completed extends string>(props: StepIndicatorProps & StepIndicatorIds<Id, Current, Completed>): ReactElement;
export function StepIndicator(props: StepIndicatorProps) {
    const { mode = 'sequential', onStepRequest } = props;
    const { steps, currentNumber } = stepProgress(props);
    return <div {...part('step-indicator', 'root')} data-krds-mode={mode}><ol {...part('step-indicator', 'list')} aria-label="진행 단계">{steps.map((step, i) => <li {...part('step-indicator', 'item', step.status)} key={step.id} aria-current={step.status === 'current' ? 'step' : undefined}><span {...part('step-indicator', 'number')}>{i + 1}</span>{step.linked ? <a {...part('step-indicator', 'label')} href={step.href} onClick={onStepRequest && (event => { event.preventDefault(); onStepRequest({ id: step.id }); })}>{step.label}</a> : <span {...part('step-indicator', 'label')}>{step.label}</span>}{step.optional && <span>선택</span>}<span {...part('step-indicator', step.status === 'complete' ? 'complete-indicator' : 'current-indicator')}>{step.status === 'complete' ? '완료' : step.status === 'current' ? '현재 단계' : '예정'}</span></li>)}</ol>{currentNumber !== null && <p data-krds-component="step-indicator" data-krds-internal="summary">{`${steps.length}단계 중 ${currentNumber}단계`}</p>}</div>;
}
