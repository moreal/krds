import { Slot, component$, useErrorBoundary, useSignal } from '@builder.io/qwik';
import { Calendar } from '../../src/components/calendar';
import { DateInput } from '../../src/components/date-input';

type Props = { mode?: 'single' | 'range'; value?: string };
const Boundary = component$(() => {
  const boundary = useErrorBoundary();
  return boundary.error ? <p data-testid="error">{String(boundary.error)}</p> : <Slot/>;
});
export const DateModeChange = component$<{ name: 'Calendar' | 'DateInput'; before: Props; after: Props }>(props => {
  const shown = useSignal(false), current = useSignal<Props>(props.before);
  return <>
    <button id="show" type="button" onClick$={() => { shown.value = true; }}>show</button>
    <button id="change" type="button" onClick$={() => { current.value = props.after; }}>change</button>
    {shown.value && <Boundary>{props.name === 'Calendar'
      ? <Calendar label="방문일" mode={current.value.mode} value={current.value.value}/>
      : <DateInput label="방문일" mode={current.value.mode} value={current.value.value}/>}</Boundary>}
  </>;
});
