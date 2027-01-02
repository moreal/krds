import { component$ } from '@builder.io/qwik';
import { TextInput } from '@unofficial-krds/qwik/text-input';

export const Example = component$(() => (
  <TextInput
    label="인증번호"
    name="code"
    type="text"
    inputMode="numeric"
    autocomplete="one-time-code"
  />
));
