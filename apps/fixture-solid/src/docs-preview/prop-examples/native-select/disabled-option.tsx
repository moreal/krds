import { NativeSelect } from '@unofficial-krds/solid/native-select';

export function Example() {
  return (
    <NativeSelect
      label="지역"
      name="region"
      options={[
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
        { value: 'jeju', label: '제주', disabled: true },
      ]}
    />
  );
}
