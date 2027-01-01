import { html } from 'lit';
import { Example } from './Example';

export class HelpPanelExample extends Example {
  override render() {
    return html`
      <krds-help-panel
        default-open
        .topics=${[
          {
            id: 'eligibility',
            title: '신청 자격',
            content: '예제 신청 자격 도움말',
            relatedLinks: [{ label: '이용약관', href: '#local-policy' }],
          },
          {
            id: 'documents',
            title: '제출 서류',
            content: '예제 제출 서류 도움말',
            relatedLinks: [],
          },
        ]}
      ></krds-help-panel>
    `;
  }
}
