---
title: 'Structured list'
---

# Structured list {#structured-list}

**구조화 목록** — 제목, 설명, 상태 같은 정보를 일정한 구조의 항목으로 나열합니다.

## 사용법 {#usage}

- 게시물이나 서비스 목록처럼 같은 구조를 가진 여러 항목을 보여 주면서, 항목별 이동 링크와 정렬, 선택 같은 기능을 함께 제공할 때 씁니다.
- 모든 항목의 정보를 같은 분류와 같은 순서로 넣습니다. 값이 없는 분류는 빼지 말고 `value`를 `null`로 두면 그 자리에 대시를 표시합니다.

## 알아 둘 점 {#notes}

- 정렬, 필터링, 검색은 직접 처리해 정리된 `items`를 넘깁니다.

## 접근성 {#accessibility}

- 새 창을 열거나 외부 애플리케이션을 실행하는 링크와 버튼은 레이블에 그 결과를 적어 둡니다.
- 미리보기 이미지를 쓸 때는 `image`의 `alt`에 대체 텍스트를 채웁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 도구 막대 버튼, 항목 링크, 체크박스, 항목 동작 사이를 차례로 이동합니다. |
| `Enter` | 초점이 있는 버튼을 실행하거나 링크 목적지로 이동합니다. |
| `Space` | 초점이 있는 체크박스를 선택하거나 해제하고, 버튼을 실행합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` **필수** | `readonly StructuredListItem[]` | — | 표시할 항목 목록입니다. 항목마다 `title`과 `metadata`(`label`과 `value` 쌍의 배열)가 필요하고, `href`를 주면 제목이 링크가 됩니다. `image`는 미리보기 이미지, `tags`는 태그 목록입니다. |
| `variant` | `'list' \| 'table'` | `"list"` | `list`는 항목을 카드 목록으로 표시합니다. `table`은 제목, `metadata`의 각 `label`, 태그를 열로 나눈 표로 표시하고, 화면이 좁으면 표만 가로로 스크롤합니다. |
| `selection` | `{ids: readonly string[]; onChange: (detail: {ids: readonly string[]}) => void}` | — | 넘기면 항목마다 선택 체크박스를 표시합니다. `ids`는 현재 선택된 항목이고, 사용자가 체크박스를 바꾸면 `onChange`가 새 `ids` 배열을 받아 불립니다. 받은 값으로 `ids`를 갱신해야 화면에 반영됩니다. |
| `sort` | `{key: string; direction: 'ascending' \| 'descending'; onChange: (detail: {key: string; direction: 'ascending' \| 'descending'}) => void}` | — | 넘기면 도구 막대에 현재 방향을 보여 주는 정렬 버튼을 표시합니다. `key`와 `direction`은 현재 정렬 상태이고, 버튼을 누르면 `onChange`가 같은 `key`와 반대 방향의 `direction`을 받아 불립니다. 받은 값으로 갱신해야 화면에 반영됩니다. |
| `highlightTerms` | `readonly string[]` | — | 넘기면 각 항목의 제목과 메타데이터 값에서 검색어와 일치하는 부분을 모두 `<mark>`로 강조합니다. 대소문자와 전각·반각 차이는 무시하고, 비어 있는 검색어는 건너뜁니다. 보이는 문자열과 접근성 이름은 바뀌지 않습니다. |
| `toolbar` | `readonly ToolbarAction[]` | — | 목록 위 도구 막대에 놓을 버튼 목록입니다. `disabled`인 버튼은 누를 수 없습니다. |
| `onToolbarAction` | `(detail: {id: string}) => void` | — | 도구 막대의 버튼을 누르면 `{id}`를 받아 불립니다. `toolbar`를 넘기면 필수입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
/** Text is plain data. Rich native content uses adapter-owned slots keyed by item ID. */
export interface StructuredListItem {
    id: string;
    title: string;
    href?: string;
    metadata: readonly {
        label: string;
        value: string | null;
    }[];
    image?: LogoData;
    tags?: readonly string[];
}

export interface LogoData {
    src: string;
    alt: string;
}

export interface ToolbarAction {
    id: string;
    label: string;
    disabled?: boolean;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/structured-list.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `selected`, `pending`, `empty` |
| `header` | — |
| `toolbar` | `pending` |
| `list` | `pending`, `empty` |
| `item` | `selected` |
| `preview` | — |
| `content` | — |
| `metadata` | — |
| `cta` | — |
| `badges` | — |
| `tags` | — |
| `actions` | — |
| `pagination` | `pending` |
| `mark` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_01.html)
