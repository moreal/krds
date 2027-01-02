import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-disclosure
    .label=${'신청 자격 보기'}
    .contentId=${'eligibility'}
    .defaultOpen=${true}
  >
    만 19세 이상이면 신청할 수 있습니다.
  </krds-disclosure>
`;
