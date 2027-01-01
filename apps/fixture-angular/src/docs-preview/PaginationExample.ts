import { Component, signal } from '@angular/core';
import { Pagination } from '@unofficial-krds/angular/pagination';

@Component({
  selector: 'docs-pagination-example',
  standalone: true,
  imports: [Pagination],
  template: ` <krds-pagination
    [page]="page()"
    [pageCount]="12"
    [hrefForPage]="hrefForPage"
    (pageChange)="page.set($event.page)"
  />`,
})
export class PaginationExample {
  readonly page = signal(1);
  readonly hrefForPage = (page: number) => '#local-results-' + page;
}
