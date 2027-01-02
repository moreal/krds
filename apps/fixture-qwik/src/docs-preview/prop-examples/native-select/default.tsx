import { component$ } from '@builder.io/qwik';
import { NativeSelect } from '@unofficial-krds/qwik/native-select';

export const Example = component$(() => (
  <NativeSelect
    label="지역"
    name="region"
    defaultValue="busan"
    options={[
      { value: 'seoul', label: '서울' },
      { value: 'busan', label: '부산' },
      { value: 'jeju', label: '제주' },
    ]}
  />
));
