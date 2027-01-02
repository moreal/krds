import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-radio-group
    .label=${'받는 방법'}
    .name=${'delivery'}
    .invalid=${true}
    .errorId=${'delivery-error'}
    .options=${[
      { value: 'online', label: '온라인으로 받기' },
      { value: 'visit', label: '창구에서 받기' },
    ]}
  ></krds-radio-group>
  <p id="delivery-error">받는 방법을 고르세요.</p>
`;
