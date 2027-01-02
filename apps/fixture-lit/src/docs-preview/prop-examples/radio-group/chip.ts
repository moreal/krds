import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-radio-group
    .label=${'방문 시간'}
    .name=${'time'}
    .defaultValue=${'am'}
    .appearance=${'chip'}
    .options=${[
      { value: 'am', label: '오전' },
      { value: 'pm', label: '오후' },
    ]}
  ></krds-radio-group>
`;
