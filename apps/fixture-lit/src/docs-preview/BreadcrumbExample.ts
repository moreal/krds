import { html } from 'lit';
import { Example } from './Example';

export class BreadcrumbExample extends Example {
  override render() {
    return html`
      <krds-breadcrumb
        omit-current
        .home=${{ label: '홈', href: '#local-home' }}
        .items=${[{ id: 'apply', label: '신청', href: '#local-apply' }]}
        .currentItem=${{ id: 'detail', label: '신청 상세' }}
      ></krds-breadcrumb>
    `;
  }
}
