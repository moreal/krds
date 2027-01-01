import { html } from 'lit';
import { Example } from './Example';

export class LinkExample extends Example {
  override render() {
    return html`
      <krds-link
        href="#local-application"
        label="신청 안내"
        .underline=${true}
      ></krds-link>
    `;
  }
}
