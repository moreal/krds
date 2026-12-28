import { html } from 'lit';
import { Example } from './Example';

export class TabBarExample extends Example {
  override render() {
    return html`
      <krds-tab-bar
        .currentId=${'home'}
        .items=${[
          { id: 'home', label: '홈', href: '#local-home', icon: 'home' },
          { id: 'apply', label: '신청', href: '#local-apply', icon: 'document' },
          { id: 'profile', label: '내 정보', href: '#local-profile', icon: 'person' },
        ]}
      ></krds-tab-bar>
    `;
  }
}
