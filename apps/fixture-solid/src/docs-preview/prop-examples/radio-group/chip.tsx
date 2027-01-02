import { RadioGroup } from '@unofficial-krds/solid/radio-group';

export function Example() {
  return (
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
  );
}
