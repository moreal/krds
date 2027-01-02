import { component$ } from '@builder.io/qwik';
import { RadioGroup } from '@unofficial-krds/qwik/radio-group';

export const Example = component$(() => (
  <RadioGroup
    label="받는 방법"
    name="delivery"
    defaultValue="online"
    options={[
      { value: 'online', label: '온라인으로 받기' },
      { value: 'visit', label: '창구에서 받기' },
    ]}
  />
));
