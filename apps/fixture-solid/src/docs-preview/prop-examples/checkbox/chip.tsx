import { Checkbox } from '@unofficial-krds/solid/checkbox';

export function Example() {
  return (
    <Checkbox
      label="주말 가능"
      name="weekend"
      defaultChecked
      appearance="chip"
    />
  );
}
