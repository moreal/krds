import { Breadcrumb } from '@unofficial-krds/react/breadcrumb';

export function Example() {
  return (
    <Breadcrumb
      home={{ href: '/', label: '홈' }}
      items={[{ id: 'cert', label: '증명서', href: '/cert' }]}
      omitCurrent={false}
      currentItem={{ id: 'issue', label: '등본 발급' }}
    />
  );
}
