import { component$ } from '@builder.io/qwik';
import { Checkbox } from '@unofficial-krds/qwik/checkbox';

export const Example = component$(() => (
  <Checkbox
    label="개인정보 수집에 동의합니다"
    name="privacy"
    required
  />
));
