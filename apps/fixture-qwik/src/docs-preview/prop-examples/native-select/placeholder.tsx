import { component$ } from '@builder.io/qwik';
import { NativeSelect } from '@unofficial-krds/qwik/native-select';

export const Example = component$(() => (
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
));
