import { Component, ErrorHandler, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, test } from 'vitest';
import { Calendar } from '../src/lib/components/calendar/calendar';
import { DateInput } from '../src/lib/components/date-input/date-input';

const settle = () => new Promise(resolve => setTimeout(resolve, 50));
@Component({ selector: 'host-calendar', standalone: true, imports: [Calendar], template: `<krds-calendar label="방문일" [mode]="mode()" [value]="value()"/>` })
class CalendarHost { mode = signal<'single' | 'range'>('single'); value = signal<string | undefined>(undefined); }
@Component({ selector: 'host-date-input', standalone: true, imports: [DateInput], template: `<krds-date-input label="방문일" [mode]="mode()" [value]="value()"/>` })
class DateInputHost { mode = signal<'single' | 'range'>('single'); value = signal<string | undefined>(undefined); }
const hosts = { Calendar: CalendarHost, DateInput: DateInputHost };
type Host = CalendarHost | DateInputHost;
const changes = [
  ['single to range', (host: Host) => {}, (host: Host) => host.mode.set('range'), /date mode/],
  ['uncontrolled to controlled', (host: Host) => {}, (host: Host) => host.value.set('2024-02-10'), /controlled mode/i],
  ['controlled to uncontrolled', (host: Host) => host.value.set('2024-02-10'), (host: Host) => host.value.set(undefined), /controlled mode/i],
] as const;
async function newModeShown(root: HTMLElement, name: keyof typeof hosts, change: string, render: () => Promise<void>) {
  if (name === 'DateInput') { root.querySelector<HTMLButtonElement>('[data-krds-part="trigger"]')?.click(); await render(); }
  if (change === 'single to range' && name === 'DateInput') return root.querySelectorAll('input[type="text"]').length === 2;
  if (change === 'single to range') {
    for (const date of ['2000-01-10', '2000-01-12']) { root.querySelector<HTMLButtonElement>(`[data-date="${date}"]`)?.click(); await render(); }
    return root.querySelectorAll('[data-date][data-krds-state~="selected"]').length > 1;
  }
  if (change === 'uncontrolled to controlled' && name === 'DateInput') return root.querySelector<HTMLInputElement>('input[type="text"]')?.value === '2024-02-10';
  if (change === 'uncontrolled to controlled') return root.querySelector('[data-date="2024-02-10"][data-krds-state~="selected"]') !== null;
  return false;
}

for (const name of ['Calendar', 'DateInput'] as const) for (const [change, before, after, message] of changes)
  test(`${name}: a ${change} change after mount reaches the ErrorHandler as a TypeError and the new mode is not rendered`, async () => {
    const errors: unknown[] = [];
    TestBed.configureTestingModule({ providers: [{ provide: ErrorHandler, useValue: { handleError: (error: unknown) => errors.push(error) } }], rethrowApplicationErrors: false });
    const fixture = TestBed.createComponent(hosts[name] as new () => Host); document.body.append(fixture.nativeElement);
    const render = async () => { await settle(); await fixture.whenStable(); };
    try {
      before(fixture.componentInstance); fixture.autoDetectChanges(); await render();
      expect([errors, fixture.nativeElement.querySelector('[data-krds-part="root"]') !== null]).toEqual([[], true]);
      after(fixture.componentInstance); await render();
      expect(errors[0]).toBeInstanceOf(TypeError); expect((errors[0] as Error).message).toMatch(message);
      expect(errors.filter(error => !(error instanceof TypeError))).toEqual([]);
      expect(await newModeShown(fixture.nativeElement, name, change, render)).toBe(false);
    } finally { fixture.destroy(); fixture.nativeElement.remove(); }
  });
