import { component$ } from '@builder.io/qwik';
import { Switch } from '@unofficial-krds/qwik/switch';

export const Example = component$(() => (
  <>
    <Switch
      label="문자로 알림 받기"
      name="sms"
      helpId="sms-help"
    />
    <p id="sms-help">심사 결과가 나오면 문자를 보냅니다.</p>
  </>
));
