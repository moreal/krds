import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-text-input
    .label=${'휴대전화 번호'}
    .name=${'phone'}
    .type=${'tel'}
    .defaultValue=${'010-1234'}
    .invalid=${true}
    .errorId=${'phone-error'}
  ></krds-text-input>
  <p id="phone-error">휴대전화 번호 11자리를 입력하세요.</p>
`;
