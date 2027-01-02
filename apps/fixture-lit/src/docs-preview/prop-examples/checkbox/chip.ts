import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-checkbox
    .label=${'주말 가능'}
    .name=${'weekend'}
    .defaultChecked=${true}
    .appearance=${'chip'}
  ></krds-checkbox>
`;
