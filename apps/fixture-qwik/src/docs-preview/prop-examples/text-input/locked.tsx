import { component$ } from '@builder.io/qwik';
import { TextInput } from '@unofficial-krds/qwik/text-input';

export const Example = component$(() => (
  <TextInput
    label="신청인 이름"
    name="applicant"
    defaultValue="홍길동"
    readOnly
  />
));
