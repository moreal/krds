import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-checkbox
    .label=${'개인정보 수집에 동의합니다'}
    .name=${'privacy'}
    .invalid=${true}
    .errorId=${'privacy-error'}
  ></krds-checkbox>
  <p id="privacy-error">신청하려면 동의해야 합니다.</p>
`;
