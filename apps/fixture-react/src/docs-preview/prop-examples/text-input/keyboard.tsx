import { TextInput } from '@unofficial-krds/react/text-input';

export function Example() {
  return (
    <TextInput
      label="인증번호"
      name="code"
      type="text"
      inputMode="numeric"
      autocomplete="one-time-code"
    />
  );
}
