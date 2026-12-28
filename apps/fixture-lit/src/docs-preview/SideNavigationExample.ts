import { html } from 'lit';
import { Example } from './Example';

export class SideNavigationExample extends Example {
  override render() {
    return html`
      <krds-side-navigation
        .currentId=${'apply-new'}
        .defaultExpandedIds=${['apply']}
        .items=${[
          { id: 'home', label: '홈', href: '#local-home' },
          {
            id: 'apply',
            label: '신청',
            children: [
              { id: 'apply-new', label: '신규 신청', href: '#local-apply' },
              { id: 'history', label: '신청 내역', href: '#local-history' },
            ],
          },
          { id: 'support', label: '지원', href: '#local-support' },
        ]}
      ></krds-side-navigation>
    `;
  }
}
