import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-text-input
    .label=${'신청인 이름'}
    .name=${'applicant'}
    .size=${'large'}
  ></krds-text-input>
`;
