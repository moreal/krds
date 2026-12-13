import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, test, vi } from 'vitest';
import { CoachMark } from '../src/lib/components/coach-mark/coach-mark';

const settle = () => new Promise(resolve => setTimeout(resolve, 50));
type Verdict = () => unknown;

@Component({ selector: 'host-coach', standalone: true, imports: [CoachMark], template: `<button id="verify-target">대상 작업</button><div id="verify-boundary"></div>
  <krds-coach-mark [open]="true" stepId="first" [steps]="steps" [boundaries]="boundaries" [onTargetAction]="verify" (stepChange)="advanced.push($event)"/>` })
class CoachHost {
  readonly steps = [{ id: 'first', targetId: 'verify-target', title: '첫 단계', instruction: '대상 작업을 하세요.', requiresAction: true }, { id: 'second', targetId: 'verify-target', title: '둘째 단계', instruction: '끝' }];
  readonly boundaries = [{ targetId: 'verify-target', insertionBoundaryId: 'verify-boundary' }];
  readonly advanced: { id: string; reason: string }[] = [];
  verdicts: Verdict[] = [];
  calls = 0;
  readonly verify = () => { const verdict = this.verdicts[this.calls++]; return verdict?.(); };
}

test('a coach mark advances on a target action only when the host verifier resolves true; a rejected, thrown or declined verification leaves the step and accepts the next action', async () => {
  const fixture = TestBed.createComponent(CoachHost); document.body.append(fixture.nativeElement);
  fixture.detectChanges(); await settle(); fixture.detectChanges();
  const host = fixture.componentInstance;
  host.verdicts = [() => Promise.reject(new Error('verifier offline')), () => { throw new Error('verifier crashed'); }, () => Promise.resolve(false), () => 'yes', () => Promise.resolve(true)];
  const target = document.getElementById('verify-target')!;
  try {
    for (let attempt = 1; attempt <= 4; attempt++) {
      target.click(); await vi.waitFor(() => expect(host.calls).toBe(attempt)); await settle();
      expect(host.advanced, `verdict ${attempt} does not advance`).toEqual([]);
    }
    target.click(); await vi.waitFor(() => expect(host.advanced).toEqual([{ id: 'second', reason: 'target-action' }]));
  } finally { fixture.destroy(); (fixture.nativeElement as HTMLElement).remove(); }
});
