import { component$ } from '@builder.io/qwik';
import { Breadcrumb } from '@unofficial-krds/qwik/breadcrumb';

export const Example = component$(() => (
  <Breadcrumb
    home={{ href: '/', label: '홈' }}
    items={[{ id: 'cert', label: '증명서', href: '/cert' }]}
    omitCurrent={false}
    currentItem={{ id: 'issue', label: '등본 발급' }}
  />
));
