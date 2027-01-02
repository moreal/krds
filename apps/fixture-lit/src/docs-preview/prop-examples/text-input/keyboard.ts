import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-text-input
    .label=${'인증번호'}
    .name=${'code'}
    .type=${'text'}
    .inputMode=${'numeric'}
    .autocomplete=${'one-time-code'}
  ></krds-text-input>
`;
