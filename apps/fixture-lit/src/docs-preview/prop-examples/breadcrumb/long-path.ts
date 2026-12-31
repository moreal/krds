import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-breadcrumb
    .home=${{ href: '/', label: '홈' }}
    .items=${[
      { id: 'civil', label: '민원', href: '/civil' },
      { id: 'cert', label: '증명서', href: '/cert' },
      { id: 'resident', label: '주민등록', href: '/resident' },
    ]}
    .maxVisible=${3}
  ></krds-breadcrumb>
`;
