import { component$ } from '@builder.io/qwik';
import { TextInput } from '@unofficial-krds/qwik/text-input';

export const Example = component$(() => (
  <>
    <TextInput
      label="신청인 이름"
      name="applicant"
      autocomplete="name"
      helpId="name-help"
    />
    <p id="name-help">주민등록증에 적힌 이름을 입력하세요.</p>
  </>
));
