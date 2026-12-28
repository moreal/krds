import { html } from 'lit';
import { Example } from './Example';

export class TagExample extends Example {
  static override properties = { ids: { state: true } };
  declare ids: readonly string[];

  constructor() {
    super();
    this.ids = [];
  }

  override render() {
    return html`
      <krds-tag
        mode="toggle"
        .items=${[{ id: 'a', label: '서울' }, { id: 'b', label: '부산' }]}
        .selectedIds=${this.ids}
        @selection-change=${(event: CustomEvent<{ ids: readonly string[] }>) => { this.ids = event.detail.ids; }}
      ></krds-tag>
      <p role="status">선택 지역: ${this.ids.map(id => (id === 'a' ? '서울' : '부산')).join(', ') || '없음'}</p>
    `;
  }
}
