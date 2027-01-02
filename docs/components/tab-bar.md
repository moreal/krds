---
title: 'Tab bars'
---

# Tab bars {#tab-bars}

**탭바** — 모바일 화면 아래에서 주요 화면 사이를 오가게 합니다.

## 사용법 {#usage}

- 모바일이나 태블릿처럼 화면이 좁을 때, 적은 수의 최상위 화면으로 빠르게 이동하는 하단 내비게이션으로 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 화면 너비가 충분하면 쓰지 않고 `MainMenu`를 씁니다.

## 알아 둘 점 {#notes}

- 본문 아래쪽에 탭바 높이만큼 여백을 두어 콘텐츠가 가려지지 않게 합니다.

## 접근성 {#accessibility}

- 아이콘은 화면 낭독기가 읽지 않으므로 `label`을 항상 채웁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 항목 사이를 차례로 이동합니다. |
| `Enter` | 초점이 있는 항목의 페이지로 이동하거나 전체메뉴 버튼을 실행합니다. |
| `Space` | 전체메뉴 버튼을 실행합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `currentId` **필수** | `string` | — | 현재 페이지에 해당하는 항목의 `id`입니다. 그 항목을 선택된 상태로 표시합니다. 경로가 바뀌면 직접 갱신합니다. |
| `items` **필수** | `OneToFive<TabBarItem> \| OneToFour<TabBarItem>` | — | 탭바에 표시할 페이지 링크 목록입니다. 항목마다 `label`, `href`, `icon`이 필요합니다. `icon`이 `home`, `document`, `person`, `help`, `search` 가운데 하나이면 그림 아이콘으로, 그 밖의 값이면 글자 그대로 표시합니다. `currentIcon`은 현재 페이지일 때 대신 쓸 아이콘이고, `badge`는 새 소식이나 읽지 않은 개수를 표시합니다. `menuAction`까지 합쳐 1개에서 5개까지 넣습니다. |
| `menuAction` | `{label: string; onRequest: () => void}` | — | 넘기면 마지막 자리에 전체메뉴 버튼을 둡니다. `label`은 버튼 이름이고, 버튼을 누르면 `onRequest`가 불립니다. 전체메뉴 화면은 직접 만들어 여기서 엽니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export type OneToFive<T> = OneToFour<T> | readonly [
    T,
    T,
    T,
    T,
    T
];

export type OneToFour<T> = OneToThree<T> | readonly [
    T,
    T,
    T,
    T
];

export type OneToThree<T> = readonly [
    T
] | readonly [
    T,
    T
] | readonly [
    T,
    T,
    T
];

export interface TabBarItem {
    id: string;
    label: string;
    href: string;
    icon: string;
    currentIcon?: string;
    badge?: string | number;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/tab-bar.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `current` |
| `list` | — |
| `item` | `current` |
| `link` | `current` |
| `icon` | — |
| `label` | — |
| `indicator` | `current` |
| `badge` | — |
| `menu-trigger` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_07.html)
