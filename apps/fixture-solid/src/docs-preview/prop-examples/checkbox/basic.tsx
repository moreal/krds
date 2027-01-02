import { Checkbox } from '@unofficial-krds/solid/checkbox';

export function Example() {
  return (
    <Checkbox
      label="개인정보 수집에 동의합니다"
      name="privacy"
      required
    />
  );
}
