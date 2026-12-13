import { afterEach, expect, test } from 'vitest';
import { createRoot } from 'react-dom/client';
import { Component, act, type ReactNode } from 'react';
import { Calendar, DateInput } from '../src/index';
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const cleanup: (() => void)[] = [];
afterEach(() => { for (const callback of cleanup.splice(0)) callback(); });
class Boundary extends Component<{ children: ReactNode; caught: unknown[] }, { error: unknown }> {
  override state = { error: null as unknown };
  static getDerivedStateFromError(error: unknown) { return { error }; }
  override componentDidCatch(error: unknown) { this.props.caught.push(error); }
  override render() { return this.state.error ? <p data-testid="error">{String(this.state.error)}</p> : this.props.children; }
}
const components = { Calendar, DateInput } as Record<string, (props: Record<string, unknown>) => ReactNode>;
const changes = [
  ['single to range', { mode: 'single' }, { mode: 'range' }, /date mode/],
  ['uncontrolled to controlled', {}, { value: '2024-02-10' }, /controlled mode/],
  ['controlled to uncontrolled', { value: '2024-02-10' }, { value: undefined }, /controlled mode/],
] as const;

for (const name of ['Calendar', 'DateInput']) for (const [change, before, after, message] of changes)
  test(`${name}: a ${change} change after mount reaches the error boundary as a TypeError and the component stops rendering`, async () => {
    const host = document.createElement('div'); document.body.append(host); const caught: unknown[] = [];
    const root = createRoot(host, { onCaughtError: () => {} }); cleanup.push(() => { act(() => root.unmount()); host.remove(); });
    const view = (props: Record<string, unknown>) => { const Rendered = components[name]!; return <Boundary caught={caught}><Rendered label="방문일" {...props}/></Boundary>; };
    await act(async () => root.render(view(before)));
    expect([caught, host.querySelector('[data-krds-part="root"]') !== null]).toEqual([[], true]);
    await act(async () => root.render(view(after)));
    expect(caught).toHaveLength(1); expect(caught[0]).toBeInstanceOf(TypeError); expect(String((caught[0] as Error).message)).toMatch(message);
    expect(host.querySelector('[data-krds-part="root"]')).toBeNull();
  });
