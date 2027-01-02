import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-textarea
    .label=${'신청 사유'}
    .name=${'reason'}
    .rows=${8}
  ></krds-textarea>
`;
