import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-textarea
    .label=${'신청 사유'}
    .name=${'reason'}
    .rows=${2}
    .invalid=${true}
    .errorId=${'reason-error'}
  ></krds-textarea>
  <p id="reason-error">신청 사유를 10자 이상 적으세요.</p>
`;
