import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-breadcrumb
    .home=${{ href: '/', label: '홈' }}
    .items=${[{ id: 'cert', label: '증명서', href: '/cert' }]}
    .omitCurrent=${false}
    .currentItem=${{ id: 'issue', label: '등본 발급' }}
  ></krds-breadcrumb>
`;
