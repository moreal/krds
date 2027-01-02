import { component$ } from '@builder.io/qwik';
import { RadioGroup } from '@unofficial-krds/qwik/radio-group';

export const Example = component$(() => (
  <RadioGroup
    label="방문 시간"
    name="time"
    defaultValue="am"
    appearance="chip"
    options={[
      { value: 'am', label: '오전' },
      { value: 'pm', label: '오후' },
    ]}
  />
));
