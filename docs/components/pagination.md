---
title: 'Pagination'
---

# Pagination {#pagination}

**페이지네이션** — 여러 페이지로 나뉜 목록에서 페이지를 옮겨 다니게 합니다.

## 사용법 {#usage}

- 긴 목록을 여러 화면으로 나누어 탐색하게 할 때 씁니다.
- 페이지 수가 아주 많으면 번호를 직접 입력하는 `direct-page`를, 목록 아래에 항목을 이어 붙이려면 `load-more`를 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 항목이 적어 한 화면에 모두 보여 줄 수 있으면 쓰지 않습니다.
- 스크롤하면 항목을 이어서 불러오는 무한 스크롤과 함께 쓰지 않습니다.

## 접근성 {#accessibility}

- `load-more`에서는 새로 추가된 첫 항목에 `firstNewItemId`와 같은 `id`를 붙입니다. 초점이 그 항목으로 이동합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 이전, 번호 링크, 다음 순으로 이동하고, `direct-page`에서는 이어서 페이지 입력란, 이동 버튼으로 이동합니다. 현재 페이지 번호와 비활성 상태인 이전·다음은 건너뜁니다. |
| `Enter` | 초점이 있는 링크의 페이지로 이동합니다. 페이지 입력란에서는 입력한 번호로 이동합니다. |
| `Enter` / `Space` | 이동 버튼이나 더 보기 버튼을 실행합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `page` | `number` | — | 현재 페이지를 직접 제어합니다. 1부터 시작합니다. |
| `defaultPage` | `number` | `1` | 직접 제어하지 않을 때 처음 페이지입니다. |
| `variant` | `'number-links' \| 'direct-page' \| 'load-more'` | `"number-links"` | `number-links`는 번호 링크 목록, `direct-page`는 번호 링크 목록에 더해 페이지 번호 입력란과 이동 버튼, `load-more`는 더 보기 버튼을 보여 줍니다. |
| `loadMore` | `{shown: number; total: number; pending: boolean; firstNewItemId?: string; onLoadMore: () => void}` | — | `load-more`에서 쓰는 필수 설정입니다. `shown`과 `total`은 표시된 항목 수와 전체 항목 수, `pending`은 불러오는 중인지, `onLoadMore`는 버튼을 눌렀을 때 불리는 콜백, `firstNewItemId`는 새로 추가된 첫 항목의 `id`입니다. 데이터를 불러오고 이 값들을 갱신하는 일은 직접 처리합니다. |
| `pageCount` | `number` | — | 전체 페이지 수입니다. `load-more`에서는 받지 않습니다. |
| `hrefForPage` | `(page: number) => string` | — | 페이지 번호를 받아 그 페이지의 주소를 돌려줍니다. 번호와 이전·다음 링크의 `href`로 쓰입니다. `load-more`에서는 받지 않습니다. |
| `onPageChange` | `(detail: {page: number}) => void` | — | 사용자가 번호, 이전·다음, 이동 버튼으로 다른 페이지를 요청하면 `{page}`를 받아 불립니다. `page`를 바깥에서 바꾸는 것으로는 불리지 않습니다. 넘기지 않으면 번호 링크는 `hrefForPage`가 돌려준 주소로 이동합니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/pagination.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `current`, `disabled`, `pending`, `invalid` |
| `list` | — |
| `item` | `current` |
| `link` | `current`, `disabled` |
| `previous` | `disabled` |
| `next` | `disabled` |
| `ellipsis` | — |
| `input` | `invalid` |
| `total` | — |
| `go` | `disabled` |
| `load-more` | `pending`, `disabled` |
| `count` | `pending` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_03_06.html)
