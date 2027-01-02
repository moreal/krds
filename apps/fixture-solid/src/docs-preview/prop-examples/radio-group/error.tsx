import { RadioGroup } from '@unofficial-krds/solid/radio-group';

export function Example() {
  return (
    <>
      <RadioGroup
        label="받는 방법"
        name="delivery"
        invalid
        errorId="delivery-error"
        options={[
          { value: 'online', label: '온라인으로 받기' },
          { value: 'visit', label: '창구에서 받기' },
        ]}
      />
      <p id="delivery-error">받는 방법을 고르세요.</p>
    </>
  );
}
