import { Textarea } from '@unofficial-krds/solid/textarea';

export function Example() {
  return (
    <Textarea
      label="신청 사유"
      name="reason"
      rows={8}
    />
  );
}
