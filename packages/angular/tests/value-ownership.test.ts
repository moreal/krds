import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { expect, test } from 'vitest';
import { Checkbox } from '../src/lib/components/checkbox/checkbox';
import { Switch } from '../src/lib/components/switch/switch';
import { RadioGroup } from '../src/lib/components/radio-group/radio-group';
import { NativeSelect } from '../src/lib/components/native-select/native-select';

const settle = () => new Promise(resolve => setTimeout(resolve, 100));
const options = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }];
const imports = [Checkbox, Switch, RadioGroup, NativeSelect, ReactiveFormsModule];

@Component({ selector: 'host-self', standalone: true, imports, template: `<form>
  <krds-checkbox label="c" [defaultChecked]="false" (checkedChange)="events.push('c')"/>
  <krds-switch label="s" [defaultChecked]="false" (checkedChange)="events.push('s')"/>
  <krds-radio-group label="r" [options]="options" defaultValue="a" (valueChange)="events.push('r')"/>
  <krds-native-select id="sel" label="n" [options]="options" defaultValue="a" (valueChange)="events.push('n')"/></form>` })
class SelfOwned { options = options; events: string[] = []; }

@Component({ selector: 'host-owned', standalone: true, imports, template: `<form>
  <krds-checkbox label="c" [checked]="c()" (checkedChange)="c.set($event.checked)"/>
  <krds-switch label="s" [checked]="s()" (checkedChange)="s.set($event.checked)"/>
  <krds-radio-group label="r" [options]="options" [value]="r()" (valueChange)="r.set($event.value)"/>
  <krds-native-select id="sel" label="n" [options]="options" [value]="n()" (valueChange)="n.set($event.value)"/></form>` })
class HostOwned { options = options; c = signal(false); s = signal(false); r = signal<string | null>('a'); n = signal('a'); }

@Component({ selector: 'host-rejects', standalone: true, imports, template: `<form>
  <krds-checkbox label="c" [checked]="false"/><krds-switch label="s" [checked]="false"/>
  <krds-radio-group label="r" [options]="options" value="a"/>
  <krds-native-select id="sel" label="n" [options]="options" value="a"/></form>` })
class HostRejects { options = options; }

@Component({ selector: 'host-forms', standalone: true, imports, template: `<form>
  <krds-checkbox label="c" [formControl]="c"/><krds-switch label="s" [formControl]="s"/>
  <krds-radio-group label="r" [options]="options" [formControl]="r"/>
  <krds-native-select id="sel" label="n" [options]="options" [formControl]="n"/></form>` })
class FormsOwned { options = options; c = new FormControl(false); s = new FormControl(false); r = new FormControl<string | null>('a'); n = new FormControl('a'); }

async function mount<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type); document.body.append(fixture.nativeElement);
  fixture.detectChanges(); await settle(); fixture.detectChanges();
  const root: HTMLElement = fixture.nativeElement;
  const checkbox = root.querySelector<HTMLInputElement>('input[type=checkbox]:not([role=switch])')!;
  const toggle = root.querySelector<HTMLInputElement>('input[role=switch]')!;
  const select = root.querySelector<HTMLSelectElement>('select')!;
  const radio = (value: string) => root.querySelector<HTMLInputElement>(`input[type=radio][value="${value}"]`)!;
  const act = () => { checkbox.click(); toggle.click(); radio('b').click(); select.value = 'b'; select.dispatchEvent(new Event('change', { bubbles: true })); };
  const native = () => [checkbox.checked, toggle.checked, radio('a').checked ? 'a' : radio('b').checked ? 'b' : null, select.value];
  const reset = async () => { root.querySelector('form')!.reset(); await settle(); fixture.detectChanges(); await settle(); };
  const rerender = async () => { await settle(); fixture.detectChanges(); await settle(); };
  return { fixture, act, native, reset, rerender, destroy: () => { fixture.destroy(); root.remove(); } };
}

test('a self-owned control keeps the user choice, reports it, and returns to its default on form reset', async () => {
  const view = await mount(SelfOwned);
  try {
    view.act(); expect(view.native()).toEqual([true, true, 'b', 'b']);
    expect(view.fixture.componentInstance.events).toEqual(['c', 's', 'r', 'n']);
    await view.rerender(); expect(view.native()).toEqual([true, true, 'b', 'b']);
    await view.reset(); expect(view.native()).toEqual([false, false, 'a', 'a']);
  } finally { view.destroy(); }
});

test('a host-owned control shows what the host accepted and ignores form reset', async () => {
  const view = await mount(HostOwned);
  try {
    view.act(); await view.rerender();
    const host = view.fixture.componentInstance;
    expect([host.c(), host.s(), host.r(), host.n()]).toEqual([true, true, 'b', 'b']);
    expect(view.native()).toEqual([true, true, 'b', 'b']);
    await view.reset(); expect(view.native()).toEqual([true, true, 'b', 'b']);
  } finally { view.destroy(); }
});

test('a host-owned control returns to the host value after render when the host does not accept the change', async () => {
  const view = await mount(HostRejects);
  try { view.act(); await view.rerender(); expect(view.native()).toEqual([false, false, 'a', 'a']); } finally { view.destroy(); }
});

test('a forms-owned control writes the user choice to its FormControl and keeps it on native form reset', async () => {
  const view = await mount(FormsOwned);
  try {
    view.act(); await view.rerender();
    const host = view.fixture.componentInstance;
    expect([host.c.value, host.s.value, host.r.value, host.n.value]).toEqual([true, true, 'b', 'b']);
    expect(view.native()).toEqual([true, true, 'b', 'b']);
    await view.reset(); expect(view.native()).toEqual([true, true, 'b', 'b']);
    host.c.setValue(false); host.r.setValue('a'); view.fixture.detectChanges(); await view.rerender();
    expect(view.native()).toEqual([false, true, 'a', 'b']);
  } finally { view.destroy(); }
});
