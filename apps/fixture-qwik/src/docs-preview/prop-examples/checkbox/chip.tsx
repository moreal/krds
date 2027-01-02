import { component$ } from '@builder.io/qwik';
import { Checkbox } from '@unofficial-krds/qwik/checkbox';

export const Example = component$(() => (
  <Checkbox
    label="주말 가능"
    name="weekend"
    defaultChecked
    appearance="chip"
  />
));
