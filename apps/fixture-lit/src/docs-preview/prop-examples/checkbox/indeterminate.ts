import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-checkbox
    .label=${'약관 전체 동의'}
    .name=${'all'}
    .indeterminate=${true}
  ></krds-checkbox>
`;
