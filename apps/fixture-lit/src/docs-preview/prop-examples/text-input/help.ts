import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-text-input
    .label=${'신청인 이름'}
    .name=${'applicant'}
    .autocomplete=${'name'}
    .helpId=${'name-help'}
  ></krds-text-input>
  <p id="name-help">주민등록증에 적힌 이름을 입력하세요.</p>
`;
