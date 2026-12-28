import { describe, expect, it } from 'vitest';
import { coachPosition } from './coach-position.js';

const viewport = { width: 1000, height: 800 }, panel = { width: 360, height: 200 };
describe('coach mark position', () => {
  it('sits under a target that has room below', () => {
    expect(coachPosition({ left: 100, top: 100, bottom: 140 }, panel, viewport)).toMatchObject({ left: 100, top: 148 });
  });
  it('moves above a target near the bottom instead of covering it', () => {
    expect(coachPosition({ left: 100, top: 700, bottom: 740 }, panel, viewport)).toMatchObject({ left: 100, top: 492 });
  });
  it('stays on screen at the right edge', () => {
    expect(coachPosition({ left: 900, top: 100, bottom: 140 }, panel, viewport).left).toBe(632);
  });
  it('scrolls on the larger side when it fits on neither', () => {
    expect(coachPosition({ left: 0, top: 300, bottom: 420 }, { width: 360, height: 700 }, viewport)).toEqual({ left: 8, top: 428, maxHeight: 364 });
  });
});
