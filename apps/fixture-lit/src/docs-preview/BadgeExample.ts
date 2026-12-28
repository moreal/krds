import { html } from 'lit';
import { Example } from './Example';

export class BadgeExample extends Example {
  override render() {
    return html`
      <krds-badge label="진행 중" appearance="outline" tone="information"></krds-badge>
    `;
  }
}
