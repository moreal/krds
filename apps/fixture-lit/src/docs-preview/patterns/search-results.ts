import { html, LitElement, nothing } from 'lit';
import { registerKrdsElements } from '@unofficial-krds/lit/register';

registerKrdsElements(customElements);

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

class SearchResults extends LitElement {
  static override properties = {
    draft: { state: true },
    query: { state: true },
    category: { state: true },
    page: { state: true },
  };
  declare draft: string;
  declare query: string;
  declare category: string;
  declare page: number;

  constructor() {
    super();
    this.draft = '';
    this.query = '';
    this.category = 'all';
    this.page = 1;
  }

  protected override createRenderRoot() {
    return this;
  }

  private submit(event: SubmitEvent) {
    event.preventDefault();
    this.query = this.draft;
    this.page = 1;
  }

  private submitOnEnter(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.isComposing) this.querySelector('form')?.requestSubmit();
  }

  override render() {
    const found = findGuides(this.query, this.category);
    const pageCount = Math.ceil(found.length / pageSize);
    return html`
      <div style="display: grid; gap: var(--krds-gap-7)">
        <form role="search" novalidate @submit=${this.submit} style="display: grid; gap: var(--krds-gap-7)">
          <krds-text-input
            label="검색어"
            type="search"
            .value=${this.draft}
            @value-change=${(event: CustomEvent<{ value: string }>) => { this.draft = event.detail.value; }}
            @keydown=${this.submitOnEnter}
          ></krds-text-input>
          <div><krds-button type="submit">검색</krds-button></div>
        </form>
        <krds-native-select
          label="분야"
          .options=${categories}
          .value=${this.category}
          @value-change=${(event: CustomEvent<{ value: string }>) => {
            this.category = event.detail.value;
            this.page = 1;
          }}
        ></krds-native-select>
        <p role="status">
          ${found.length ? `안내 ${found.length}건` : '찾는 안내가 없습니다. 검색어나 분야를 바꿔 보세요.'}
        </p>
        <krds-structured-list
          .columns=${columns}
          .items=${found.slice((this.page - 1) * pageSize, this.page * pageSize)}
          .highlightTerms=${[this.query]}
        ></krds-structured-list>
        ${pageCount > 1
          ? html`<krds-pagination
              .page=${this.page}
              .pageCount=${pageCount}
              .hrefForPage=${(next: number) => `#local-guides-${next}`}
              @page-change=${(event: CustomEvent<{ page: number }>) => { this.page = event.detail.page; }}
            ></krds-pagination>`
          : nothing}
      </div>
    `;
  }
}
customElements.define('app-search-results', SearchResults);

export const example = () => html`<app-search-results></app-search-results>`;
