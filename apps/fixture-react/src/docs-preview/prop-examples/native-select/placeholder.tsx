import { NativeSelect } from '@unofficial-krds/react/native-select';

export function Example() {
  return (
    <NativeSelect
      label="지역"
      name="region"
      required
      options={[
        { value: '', label: '지역을 고르세요' },
        { value: 'seoul', label: '서울' },
        { value: 'busan', label: '부산' },
        { value: 'jeju', label: '제주' },
      ]}
    />
  );
}
