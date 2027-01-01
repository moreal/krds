import { html } from 'lit';
import { Example } from './Example';

export class PaginationExample extends Example {
  static override properties = { page: { state: true } };
  declare page: number;

  constructor() {
    super();
    this.page = 1;
  }

  override render() {
    return html`
      <krds-pagination
        .page=${this.page}
        .pageCount=${12}
        .hrefForPage=${(page: number) => `#local-results-${page}`}
        @page-change=${(event: CustomEvent<{ page: number }>) => {
          this.page = event.detail.page;
        }}
      ></krds-pagination>
    `;
  }
}
