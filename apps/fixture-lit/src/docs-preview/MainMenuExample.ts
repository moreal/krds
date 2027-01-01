import { html } from 'lit';
import { Example } from './Example';

export class MainMenuExample extends Example {
  override render() {
    return html`
      <krds-main-menu
        .currentId=${'home'}
        .items=${[
          { id: 'home', label: '홈', href: '#local-home' },
          { id: 'support', label: '지원', href: '#local-support' },
        ]}
      ></krds-main-menu>
    `;
  }
}
