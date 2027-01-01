import { Tabs } from '@unofficial-krds/solid';
export function TabsExample() {
  return (
    <Tabs
      label="안내"
      items={[
        { value: 'overview', label: '개요', content: '개요 내용' },
        { value: 'details', label: '상세', content: '상세 내용' },
      ]}
    />
  );
}
