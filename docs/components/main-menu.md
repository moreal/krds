---
title: 'Main menu'
---

# Main menu {#main-menu}

**메인 메뉴** — 서비스의 주요 메뉴를 펼쳐 보여 주는 전역 탐색입니다.

## 사용법 {#usage}

- 사이트의 주요 영역을 탐색하는 최상위 메뉴로 씁니다. 보통 `Header` 안에 둡니다.
- 레이블만으로 내용을 알기 어려운 메뉴에는 `description`으로 설명을 덧붙입니다.
- 하위 메뉴는 마우스를 올리는 것만으로 열리지 않습니다. 눌러서 엽니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 메뉴의 계층 순서대로 이동합니다. 접힌 하위 메뉴는 건너뜁니다. |
| `Enter` / `Space` | 하위 메뉴를 여는 버튼에서 누르면 하위 메뉴를 펼치거나 접습니다. |
| `Enter` | 초점이 있는 링크로 이동합니다. |
| `Escape` | 펼쳐진 하위 메뉴를 모두 닫고 초점을 그 메뉴가 속한 최상위 메뉴 버튼으로 옮깁니다. 펼쳐진 하위 메뉴가 없으면 좁은 화면의 메뉴 레이어를 닫습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | `"메인 메뉴"` | 내비게이션 영역의 이름입니다. 화면 낭독기가 이 이름으로 영역을 읽습니다. `Header` 안에서는 `Header`의 `navigationLabel`을 씁니다. |
| `mobileTriggerId` | `string` | — | 좁은 화면에 나타나는 메뉴 열기 버튼의 `id`입니다. |
| `mobileTriggerLabel` | `string` | `"전체메뉴"` | 메뉴 열기 버튼의 이름입니다. |
| `items` **필수** | `readonly NavigationItem[]` | — | 메뉴 항목 목록입니다. 항목마다 `id`와 `label`을 넘깁니다. `href`가 있는 항목은 링크가 되고, `children`이 있는 항목에는 하위 메뉴를 여는 버튼이 나옵니다. `description`은 항목 설명으로 표시합니다. |
| `currentId` | `string` | — | 현재 페이지에 해당하는 항목의 `id`입니다. 그 항목을 현재 위치로 표시합니다. |
| `expandedId` | `string \| null` | — | 펼쳐진 최상위 항목의 `id`를 직접 제어합니다. `null`이면 모두 접힌 상태입니다. `onExpandedChange`와 함께 씁니다. |
| `defaultExpandedId` | `string \| null` | `null` | 직접 제어하지 않을 때 처음 펼쳐 둘 항목의 `id`입니다. |
| `onExpandedChange` | `(detail: {id: string \| null}) => void` | — | 사용자가 하위 메뉴를 펼치거나 접으려 할 때 불립니다. 펼칠 항목을 `{id}`로 받고, 모두 접을 때는 `id`가 `null`입니다. |
| `mobileOpen` | `boolean` | — | 좁은 화면의 메뉴 레이어가 열려 있는지를 직접 제어합니다. `onMobileOpenChange`와 함께 씁니다. |
| `defaultMobileOpen` | `boolean` | `false` | 직접 제어하지 않을 때 메뉴 레이어의 처음 열림 상태입니다. |
| `onMobileOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 메뉴 레이어를 열거나 닫으려 할 때 불립니다. 바뀔 상태를 `{open}`으로 받습니다. |
| `query` | `string` | — | 메뉴 검색창에 채울 검색어입니다. 메뉴가 복잡해 메뉴 검색을 제공할 때 `onQueryChange`와 함께 씁니다. |
| `onQueryChange` | `(detail: ValueChangeDetails<string>) => void` | — | `query`와 함께 넘기면 메뉴 검색창을 표시하고, 사용자가 검색어를 바꿀 때 불립니다. 새 검색어를 `{value}`로 받습니다. |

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

export interface OpenChangeDetails {
    open: boolean;
}

export interface ValueChangeDetails<T> {
    value: T;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/main-menu.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `expanded`, `collapsed`, `current`, `mobile-open` |
| `list` | — |
| `item` | `current`, `expanded`, `collapsed` |
| `trigger` | `expanded`, `collapsed`, `current` |
| `link` | `current` |
| `indicator` | — |
| `submenu` | `expanded`, `collapsed` |
| `submenu-title` | — |
| `description` | — |
| `utilities` | — |
| `mobile-trigger` | `expanded`, `collapsed` |
| `mobile-content` | `mobile-open` |
| `back` | — |
| `close` | — |
| `search` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_03_02.html)
