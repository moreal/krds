import { html } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

export const example = () => html`
  <krds-native-select
    .label=${'지역'}
    .name=${'region'}
    .defaultValue=${'busan'}
    .options=${[
      { value: 'seoul', label: '서울' },
      { value: 'busan', label: '부산' },
      { value: 'jeju', label: '제주' },
    ]}
  ></krds-native-select>
`;
