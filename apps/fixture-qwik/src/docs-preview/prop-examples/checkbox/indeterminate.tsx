import { component$ } from '@builder.io/qwik';
import { Checkbox } from '@unofficial-krds/qwik/checkbox';

export const Example = component$(() => (
  <Checkbox
    label="약관 전체 동의"
    name="all"
    indeterminate
  />
));
