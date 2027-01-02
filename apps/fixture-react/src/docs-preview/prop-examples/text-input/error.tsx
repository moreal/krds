import { TextInput } from '@unofficial-krds/react/text-input';

export function Example() {
  return (
    <>
      <TextInput
        label="휴대전화 번호"
        name="phone"
        type="tel"
        defaultValue="010-1234"
        invalid
        errorId="phone-error"
      />
      <p id="phone-error">휴대전화 번호 11자리를 입력하세요.</p>
    </>
  );
}
