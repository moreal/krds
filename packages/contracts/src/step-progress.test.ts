import { describe, expect, it } from 'vitest';
import { stepProgress } from './step-progress.js';

const steps = [{ id: 'terms', label: '약관 확인', href: '/terms' }, { id: 'form', label: '정보 입력', href: '/form' }, { id: 'done', label: '신청 완료', href: '/done' }];
const statuses = (state: Parameters<typeof stepProgress>[0]) => stepProgress(state).steps.map(step => step.status);
const linked = (state: Parameters<typeof stepProgress>[0]) => stepProgress(state).steps.filter(step => step.linked).map(step => step.id);

describe('a sequential process', () => {
  it('completes the steps before the current one and links only those', () => {
    expect(statuses({ steps, currentId: 'form' })).toEqual(['complete', 'current', 'pending']);
    expect(linked({ steps, currentId: 'form' })).toEqual(['terms']);
    expect(stepProgress({ steps, currentId: 'form' }).currentNumber).toBe(2);
  });

  it('is complete as a whole when no step is current', () => {
    expect(statuses({ steps, currentId: null })).toEqual(['complete', 'complete', 'complete']);
    expect(stepProgress({ steps, currentId: null }).currentNumber).toBeNull();
  });
});

describe('an adaptive process', () => {
  it('completes the steps the host names, in any order, and links every step', () => {
    expect(statuses({ steps, mode: 'adaptive', currentId: 'terms', completedIds: ['done'] })).toEqual(['current', 'pending', 'complete']);
    expect(linked({ steps, mode: 'adaptive', currentId: 'terms', completedIds: ['done'] })).toEqual(['terms', 'form', 'done']);
  });

  it('shows a completed step as current while the user revisits it', () => {
    expect(statuses({ steps, mode: 'adaptive', currentId: 'terms', completedIds: ['terms'] })).toEqual(['current', 'pending', 'pending']);
  });
});

it.each([
  ['too few steps', { steps: steps.slice(1), currentId: 'form' }],
  ['a repeated id', { steps: [...steps, steps[0]!], currentId: 'form' }],
  ['an unknown current step', { steps, currentId: 'review' }],
  ['an unknown mode', { steps, currentId: 'form', mode: 'free' }],
  ['completedIds in a sequential process', { steps, currentId: 'form', completedIds: ['terms'] }],
  ['an adaptive process without completedIds', { steps, currentId: 'form', mode: 'adaptive' }],
  ['completedIds after every step is complete', { steps, currentId: null, mode: 'adaptive', completedIds: ['terms'] }],
  ['an unknown completed step', { steps, currentId: 'form', mode: 'adaptive', completedIds: ['review'] }],
])('rejects %s', (_, state) => {
  expect(() => stepProgress(state)).toThrow(TypeError);
});
