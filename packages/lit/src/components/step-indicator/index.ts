import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { stepProgress, type StepIndicatorContract } from '@unofficial-krds/contracts';
import { KrdsElement } from '../base.js';
export class StepIndicator extends KrdsElement {
    static override properties = { steps: { attribute: false }, currentId: { attribute: 'current-id' }, completedIds: { attribute: false }, mode: { type: String } };
    declare steps: readonly StepIndicatorContract['steps'][number][];
    declare currentId: StepIndicatorContract['currentId'];
    declare completedIds: StepIndicatorContract['completedIds'];
    declare mode: NonNullable<StepIndicatorContract['mode']>;
    constructor() { super(); this.steps = []; this.mode = 'sequential'; }
    override render() { const { steps, currentNumber } = stepProgress(this); return html `<div data-krds-component="step-indicator" data-krds-part="root" data-krds-state="" part="root" data-krds-mode=${this.mode}><ol data-krds-component="step-indicator" data-krds-part="list" data-krds-state="" part="list" aria-label="진행 단계">${steps.map((step, index) => html `<li data-krds-component="step-indicator" data-krds-part="item" data-krds-state=${step.status} part="item" aria-current=${ifDefined(step.status === 'current' ? 'step' : undefined)}><span data-krds-component="step-indicator" data-krds-part="number" data-krds-state="" part="number">${index + 1}</span>${step.linked ? html `<a data-krds-component="step-indicator" data-krds-part="label" data-krds-state="" part="label" href=${step.href!} @click=${(event: Event) => { if (!this.emitCancelable('step-request', { id: step.id }))
        event.preventDefault(); }}>${step.label}</a>` : html `<span data-krds-component="step-indicator" data-krds-part="label" data-krds-state="" part="label">${step.label}</span>`}${step.optional ? html `<span>선택</span>` : ''}${step.status === 'complete' ? html `<span data-krds-component="step-indicator" data-krds-part="complete-indicator" data-krds-state="" part="complete-indicator">완료</span>` : html `<span data-krds-component="step-indicator" data-krds-part="current-indicator" data-krds-state="" part="current-indicator">${step.status === 'current' ? '현재 단계' : '예정'}</span>`}</li>`)}</ol>${currentNumber === null ? '' : html `<p data-krds-component="step-indicator" data-krds-internal="summary">${steps.length}단계 중 ${currentNumber}단계</p>`}</div>`; }
}
