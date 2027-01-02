import { component$ } from '@builder.io/qwik';
import { Disclosure } from '@unofficial-krds/qwik/disclosure';

export const Example = component$(() => (
  <Disclosure
    label="신청 자격 보기"
    contentId="eligibility"
    defaultOpen
  >
    만 19세 이상이면 신청할 수 있습니다.
  </Disclosure>
));
