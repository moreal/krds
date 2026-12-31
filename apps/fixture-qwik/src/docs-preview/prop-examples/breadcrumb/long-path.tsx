import { component$ } from '@builder.io/qwik';
import { Breadcrumb } from '@unofficial-krds/qwik/breadcrumb';

export const Example = component$(() => (
  <Breadcrumb
    home={{ href: '/', label: '홈' }}
    items={[
      { id: 'civil', label: '민원', href: '/civil' },
      { id: 'cert', label: '증명서', href: '/cert' },
      { id: 'resident', label: '주민등록', href: '/resident' },
    ]}
    maxVisible={3}
  />
));
