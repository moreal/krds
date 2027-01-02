import type { StepIndicatorStep } from './full-catalog.js';

export interface StepProgress extends StepIndicatorStep { status: 'pending' | 'current' | 'complete'; linked: boolean; }
interface StepIndicatorState { steps: readonly StepIndicatorStep[]; currentId: string | null; mode?: string; completedIds?: readonly string[]; }

/** Derives each step's status from the one current step. Throws on a state that the `StepIndicator` types reject. */
export function stepProgress({ steps, currentId, mode = 'sequential', completedIds }: StepIndicatorState): { steps: StepProgress[]; currentNumber: number | null; } {
  const ids = steps.map(step => step.id);
  if (steps.length < 3 || steps.length > 7)
    throw new TypeError('StepIndicator requires three to seven steps');
  if (new Set(ids).size !== ids.length)
    throw new TypeError('StepIndicator requires a unique id for each step');
  if (mode !== 'sequential' && mode !== 'adaptive')
    throw new TypeError('StepIndicator mode must be sequential or adaptive');
  if (currentId !== null && !ids.includes(currentId))
    throw new TypeError('StepIndicator currentId must name one of the steps, or be null when every step is complete');
  if (mode === 'adaptive' && currentId !== null ? !completedIds : completedIds)
    throw new TypeError('StepIndicator takes completedIds only for an adaptive process that has a current step');
  if (completedIds?.some(id => !ids.includes(id)))
    throw new TypeError('StepIndicator completedIds must name the steps');
  const current = currentId === null ? steps.length : ids.indexOf(currentId);
  return {
    currentNumber: currentId === null ? null : current + 1,
    steps: steps.map((step, index) => {
      const complete = completedIds ? completedIds.includes(step.id) : index < current;
      const status = index === current ? 'current' : complete ? 'complete' : 'pending';
      return { ...step, status, linked: Boolean(step.href) && (mode === 'adaptive' || status === 'complete') };
    }),
  };
}
