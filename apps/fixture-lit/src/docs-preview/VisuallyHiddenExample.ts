import { html } from 'lit';
import { Example } from './Example';

export class VisuallyHiddenExample extends Example {
  override render() {
    return html`
      <krds-button
        variant="secondary"
        size="small"
        aria-describedby="hidden-help"
        >신청 확인</krds-button
      >
      <krds-visually-hidden
        id="hidden-help"
        lang="ko"
        .content=${'신청 내용을 확인하세요'}
      ></krds-visually-hidden>
    `;
  }
}
