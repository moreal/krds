---
title: 'Text list'
---

# Text list {#text-list}

**텍스트 목록** — 관련된 내용을 순서가 있거나 없는 목록으로 나열합니다.

## 사용법 {#usage}

- 서로 관련된 짧은 텍스트 항목을 나열할 때 씁니다.
- 항목의 중요도가 같으면 순서 없는 목록을, 순서나 순위가 있으면 순서 있는 목록을 씁니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `ordered` | `boolean` | `false` | `true`로 두면 번호가 붙는 순서 있는 목록(`ol`)으로 표시합니다. |
| `marker` | `'dot' \| 'dash' \| 'hollow'` | `"dot"` | 순서 없는 목록의 글머리 기호 모양입니다. |
| `items` **필수** | `readonly TextListItem[]` | — | 목록 항목입니다. 항목마다 `id`와 `content`를 주고, `children`에 하위 항목을 넣으면 중첩 목록이 됩니다. 3수준까지 중첩할 수 있습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface TextListItem {
    id: string;
    content: string;
    children?: readonly NestedTextListItem[];
}

export interface NestedTextListItem {
    id: string;
    content: string;
    children?: readonly DeepestTextListItem[];
}

export interface DeepestTextListItem {
    id: string;
    content: string;
    children?: never;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/text-list.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `ordered`, `unordered`, `level-1`, `level-2`, `level-3` |
| `item` | `level-1`, `level-2`, `level-3` |
| `marker` | — |
| `content` | — |
| `nested-list` | `ordered`, `unordered`, `level-1`, `level-2`, `level-3` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_13.html)
