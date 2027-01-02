import { component$ } from '@builder.io/qwik';
import { Switch } from '@unofficial-krds/qwik/switch';

export const Example = component$(() => (
  <Switch
    label="문자로 알림 받기"
    name="sms"
    defaultChecked
    disabled
  />
));
