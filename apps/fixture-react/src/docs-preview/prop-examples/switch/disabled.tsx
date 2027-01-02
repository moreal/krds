import { Switch } from '@unofficial-krds/react/switch';

export function Example() {
  return (
    <Switch
      label="문자로 알림 받기"
      name="sms"
      defaultChecked
      disabled
    />
  );
}
