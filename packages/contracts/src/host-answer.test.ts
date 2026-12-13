import { describe, expect, it } from 'vitest';
import { hostAccepted } from './host-answer.js';

describe('host answer', () => {
  it.each([
    ['true', () => true, true], ['a promise of true', () => Promise.resolve(true), true],
    ['false', () => false, false], ['a promise of false', () => Promise.resolve(false), false],
    ['no answer', () => undefined, false], ['a truthy non-boolean', () => 'yes' as unknown as boolean, false],
    ['a rejection', () => Promise.reject(new Error('host failed')), false],
    ['a throw', () => { throw new Error('host failed'); }, false],
  ])('%s → %s', async (_, answer, accepted) => expect(await hostAccepted(answer)).toBe(accepted));
  it('asks the host at once, before the caller awaits', () => {
    let asked = false;
    void hostAccepted(() => { asked = true; return true; });
    expect(asked).toBe(true);
  });
});
