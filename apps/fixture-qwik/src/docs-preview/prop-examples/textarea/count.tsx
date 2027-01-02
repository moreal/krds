import { component$ } from '@builder.io/qwik';
import { Textarea } from '@unofficial-krds/qwik/textarea';

export const Example = component$(() => (
  <Textarea
    label="신청 사유"
    name="reason"
    defaultValue="이사한 곳의 주소를 바꾸려고 합니다."
    maxLength={200}
  />
));
