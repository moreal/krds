---
title: 'Side navigation'
---

# Side navigation {#side-navigation}

**사이드 메뉴** — 같은 묶음 안의 하위 페이지를 옆에서 오갈 수 있게 합니다.

## 사용법 {#usage}

- 메인 메뉴에서 고른 메뉴 아래에 화면이 많아, 본문 옆에서 세로 목록으로 훑어보고 이동하게 할 때 씁니다.
- `currentId`로 현재 화면의 항목을 표시합니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 화면 수가 5개 미만인 작은 서비스에는 쓰지 않습니다.
- 본문 영역이 넓어야 하는 화면에는 쓰지 않습니다.

## 알아 둘 점 {#notes}

- 좁은 화면에서도 스스로 숨지 않습니다. 직접 숨기려면 같은 경로를 탐색할 다른 수단을 제공합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 화면에 보이는 링크와 펼침 버튼을 계층 순서대로 이동합니다. 접힌 하위 메뉴는 건너뜁니다. |
| `Enter` | 링크에서는 해당 화면으로 이동하고, 펼침 버튼에서는 하위 메뉴를 펼치거나 접습니다. |
| `Space` | 펼침 버튼에서 하위 메뉴를 펼치거나 접습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` **필수** | `readonly NavigationItem[]` | — | 메뉴 항목의 계층 목록입니다. 각 항목은 `id`, `label`과 선택적인 `href`, `children`을 가집니다. `children`이 있는 항목에는 하위 메뉴를 펼치는 버튼이 붙습니다. |
| `currentId` | `string` | — | 현재 화면에 해당하는 항목의 `id`입니다. 그 링크를 강조하고 `aria-current="page"`로 표시합니다. |
| `expandedIds` | `readonly string[]` | — | 펼쳐진 가지의 `id` 목록을 직접 제어합니다. `onExpandedChange`에서 받은 목록으로 갱신해야 합니다. |
| `defaultExpandedIds` | `readonly string[]` | — | 직접 제어하지 않을 때 처음에 펼쳐 둘 가지의 `id` 목록입니다. |
| `onExpandedChange` | `(detail: {ids: readonly string[]}) => void` | — | 사용자가 가지를 펼치거나 접으면 바뀐 뒤의 전체 목록을 `{ids}`로 받아 불립니다. |
| `title` | `string` | — | 메뉴 위에 보여 줄 제목입니다. 내비게이션 영역의 이름으로도 쓰이며, 주지 않으면 이름은 “사이드 메뉴”입니다. |
| `parentLink` | `LinkData` | — | 헤더에 두는 상위 메뉴로 가는 링크입니다. `label`과 `href`를 가집니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export type NavigationItem = {
    id: string;
    label: string;
    description?: string;
} & ({
    href: string;
    children?: readonly NavigationItem[];
} | {
    href?: never;
    children: readonly NavigationItem[];
});

export interface LinkData {
    id?: string;
    label: string;
    href: string;
    target?: string;
    rel?: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/side-navigation.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `current`, `expanded`, `collapsed` |
| `header` | — |
| `parent-link` | — |
| `list` | — |
| `item` | `current`, `expanded`, `collapsed` |
| `link` | `current` |
| `trigger` | `expanded`, `collapsed` |
| `submenu` | `expanded`, `collapsed` |
| `indicator` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_03_04.html)
