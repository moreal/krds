import { Breadcrumb } from '@unofficial-krds/solid/breadcrumb';

export function Example() {
  return (
    <Breadcrumb
      home={{ href: '/', label: '홈' }}
      items={[{ id: 'cert', label: '증명서', href: '/cert' }]}
    />
  );
}
