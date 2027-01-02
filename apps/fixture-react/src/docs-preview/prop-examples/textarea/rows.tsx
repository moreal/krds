import { Textarea } from '@unofficial-krds/react/textarea';

export function Example() {
  return (
    <Textarea
      label="신청 사유"
      name="reason"
      rows={8}
    />
  );
}
