import { component$ } from '@builder.io/qwik';
import { Textarea } from '@unofficial-krds/qwik/textarea';

export const Example = component$(() => (
  <Textarea
    label="신청 사유"
    name="reason"
    rows={8}
  />
));
