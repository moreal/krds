import { TextInput } from '@unofficial-krds/solid/text-input';

export function Example() {
  return (
    <TextInput
      label="신청인 이름"
      name="applicant"
      defaultValue="홍길동"
      readOnly
    />
  );
}
