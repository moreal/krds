import { Component, computed, signal } from '@angular/core';
import { Button } from '@unofficial-krds/angular/button';
import { NativeSelect } from '@unofficial-krds/angular/native-select';
import { Pagination } from '@unofficial-krds/angular/pagination';
import { StructuredList } from '@unofficial-krds/angular/structured-list';
import { TextInput } from '@unofficial-krds/angular/text-input';

const guides = [
  { id: 'move', title: '이사한 뒤 주소 바꾸기', category: 'living', date: '2026-12-21' },
  { id: 'parking', title: '거주자 주차 신청하기', category: 'living', date: '2026-12-14' },
  { id: 'waste', title: '큰 쓰레기 버리기', category: 'living', date: '2026-11-30' },
  { id: 'noise', title: '층간 소음 상담받기', category: 'living', date: '2026-11-09' },
  { id: 'library', title: '도서관 회원 가입하기', category: 'culture', date: '2026-12-18' },
  { id: 'gym', title: '체육관 이용 신청하기', category: 'culture', date: '2026-12-02' },
  { id: 'concert', title: '무료 공연 예약하기', category: 'culture', date: '2026-10-27' },
];
const categories = [
  { value: 'all', label: '전체' },
  { value: 'living', label: '생활' },
  { value: 'culture', label: '문화' },
];
const columns = [{ id: 'date', label: '등록일' }];
const pageSize = 3;

function findGuides(query: string, category: string) {
  return guides
    .filter(guide => guide.title.includes(query.trim()) && (category === 'all' || guide.category === category))
    .map(({ id, title, date }) => ({ id, title, metadata: { date } }));
}

@Component({
  selector: 'app-search-results',
  imports: [Button, NativeSelect, Pagination, StructuredList, TextInput],
  template: `
    <div style="display: grid; gap: var(--krds-gap-7)">
      <form role="search" novalidate (submit)="submit($event)" style="display: grid; gap: var(--krds-gap-7)">
        <krds-text-input
          id="guide-query"
          label="검색어"
          type="search"
          [value]="draft()"
          (valueChange)="draft.set($event.value)"
        />
        <div><button krdsButton type="submit">검색</button></div>
      </form>
      <krds-native-select
        id="guide-category"
        label="분야"
        [options]="categories"
        [value]="category()"
        (valueChange)="changeCategory($event.value)"
      />
      <p role="status">
        {{ found().length ? '안내 ' + found().length + '건' : '찾는 안내가 없습니다. 검색어나 분야를 바꿔 보세요.' }}
      </p>
      <krds-structured-list [columns]="columns" [items]="shown()" [highlightTerms]="[query()]" />
      @if (pageCount() > 1) {
        <krds-pagination
          [page]="page()"
          [pageCount]="pageCount()"
          [hrefForPage]="hrefForPage"
          (pageChange)="page.set($event.page)"
        />
      }
    </div>
  `,
})
export class SearchResults {
  readonly categories = categories;
  readonly columns = columns;
  readonly draft = signal('');
  readonly query = signal('');
  readonly category = signal('all');
  readonly page = signal(1);
  readonly found = computed(() => findGuides(this.query(), this.category()));
  readonly pageCount = computed(() => Math.ceil(this.found().length / pageSize));
  readonly shown = computed(() => this.found().slice((this.page() - 1) * pageSize, this.page() * pageSize));
  readonly hrefForPage = (next: number) => `#local-guides-${next}`;

  submit(event: Event) {
    event.preventDefault();
    this.query.set(this.draft());
    this.page.set(1);
  }

  changeCategory(value: string) {
    this.category.set(value);
    this.page.set(1);
  }
}
