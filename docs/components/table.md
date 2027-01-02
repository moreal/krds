---
title: 'Table'
---

# Table {#table}

**표** — 행과 열로 정리한 데이터를 비교하기 쉽게 보여 줍니다.

## 사용법 {#usage}

- 통계 데이터나 게시물 목록처럼 행과 열로 정리되는 데이터를 비교해 볼 수 있게 할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 요소를 격자로 배치하려는 목적으로는 쓰지 않습니다.
- 항목 선택이나 항목별 동작처럼 복잡한 상호작용이 필요하면 `StructuredList`를 씁니다.

## 접근성 {#accessibility}

- `caption`에는 표의 목적과 헤더 구성을 풀어 적습니다. 헤더 `label`을 대신하지 않습니다.
- 행을 대표하는 열이 있으면 `rowHeaderColumnId`로 지정합니다. 자동으로 정해지지 않습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 정렬 버튼 사이를 이동합니다. 일반 셀에는 초점이 가지 않습니다. 표가 가로로 넘치면 스크롤 영역과 좌우 이동 버튼에도 초점이 갑니다. |
| `Enter` / `Space` | 초점이 있는 열 헤더의 정렬 버튼을 실행합니다. 초점은 그 버튼에 남습니다. |
| `←` / `→` | 표가 가로로 넘칠 때, 초점이 있는 스크롤 영역을 좌우로 스크롤합니다. |

## 속성 {#props}

### 표 만들기 {#props-columns}

열은 `columns`에, 행은 `rows`에 넣습니다. 행의 `cells`는 열의 `id`로 값을 찾습니다.

### 행 제목 정하기 {#props-row-header}

각 행이 무엇에 관한 것인지 나타내는 열을 정합니다. 화면 낭독기가 값을 읽을 때 행 제목도 함께 읽습니다.

### 빈 값 표시하기 {#props-empty-cell}

값이 없는 칸은 비워 두지 않고 `null`을 넣습니다. 대시로 표시합니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `rowHeaderColumnId` | `string` | — | 행 제목으로 쓸 열의 `id`입니다. 지정하면 그 열의 셀을 행 헤더로 표시해, 화면 낭독기가 각 데이터 셀을 행 제목과 함께 읽습니다. `columns`에 없는 `id`이면 오류가 납니다. |
| `caption` **필수** | `string` | — | 표의 제목이자 설명입니다. 표의 목적과 어떤 헤더로 구성되는지를 문장으로 적습니다. |
| `columns` **필수** | `readonly PlainTableColumn[] \| readonly TableColumn[]` | — | 열 정의 목록입니다. `label`은 열 헤더 문구이고, `kind`가 `number`인 열은 끝쪽(오른쪽)으로, `text`와 `date`인 열은 시작쪽(왼쪽)으로 정렬합니다. `sortable`이 `true`인 열은 헤더에 정렬 버튼이 생기며, 이때 `onSortChange`가 필수입니다. 우편번호처럼 양을 나타내지 않는 숫자는 `text`로 지정합니다. |
| `onSortChange` | `(detail: {columnId: string; direction: 'ascending' \| 'descending'}) => void` | — | 사용자가 열 헤더의 정렬 버튼을 누르면 불리고, 요청한 `columnId`와 `direction`을 받습니다. 지금 오름차순으로 정렬된 열을 누르면 `descending`을, 그 밖에는 `ascending`을 요청합니다. 여기서 `rows`를 다시 정렬하고 `sort`를 갱신합니다. |
| `rows` **필수** | `readonly {id: string; cells: Readonly<Record<string, string \| number \| null>>}[]` | — | 행 데이터 목록입니다. `cells`는 열 `id`를 키로 하는 값의 묶음이며, 값이 `null`인 셀에는 대시를 표시합니다. |
| `sort` | `{columnId: string; direction: 'ascending' \| 'descending'}` | — | 현재 정렬 기준 열과 방향입니다. 해당 열 헤더에 정렬 방향을 표시합니다. 생략하면 어느 열도 정렬된 상태로 표시하지 않습니다. 정렬을 제공한다면 처음에는 첫 번째 열을 기준으로 정렬해 둡니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface PlainTableColumn extends TableColumn {
    sortable?: false;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/table.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `ascending`, `descending`, `overflow` |
| `caption` | — |
| `head` | — |
| `body` | — |
| `row` | — |
| `header-cell` | `ascending`, `descending` |
| `cell` | — |
| `sort-trigger` | `ascending`, `descending` |
| `scroll-region` | `overflow` |
| `scroll-previous` | `overflow` |
| `scroll-next` | `overflow` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_11.html)
