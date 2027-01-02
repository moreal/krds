---
title: 'Resize'
---

# Resize {#resize}

**화면 크기 조정** — 화면의 글자와 요소 크기를 사용자가 조절하게 합니다.

## 사용법 {#usage}

- 사용자가 읽기 편한 배율로 화면 크기를 바꿀 수 있게 할 때 씁니다.
- 목록 끝의 초기화 버튼은 배율이 100%인 단계로 돌아갑니다. 100% 단계가 없으면 표시하지 않습니다.
- 이 컴포넌트는 선택한 값만 알려 줍니다. 실제로 화면에 배율을 적용하고 선택을 저장하는 일은 `onValueChange`에서 직접 합니다.

## 접근성 {#accessibility}

- 배율을 키웠을 때 콘텐츠가 가려지거나 기능을 쓸 수 없게 되면 안 됩니다. 배치는 달라져도 내용은 같아야 합니다.
- 배율은 CSS `transform`으로 화면만 키우지 말고, 콘텐츠가 다시 배치되는 반응형 레이아웃으로 적용합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Enter` / `Space` | 버튼에 초점이 있으면 옵션 목록을 펼치거나 접습니다. 옵션에 초점이 있으면 그 옵션을 선택하고 목록을 접습니다. 초기화 버튼에서는 100% 단계를 선택하고 목록을 접습니다. |
| `Tab` / `Shift+Tab` | 버튼, 펼쳐진 옵션, 초기화 버튼 사이를 차례로 이동합니다. |
| `Esc` | 옵션 목록을 접고 버튼으로 초점을 돌려줍니다. |
| `↑` / `↓` | 목록이 접힌 상태에서 이전 또는 다음 단계를 바로 선택합니다. 처음과 끝에서 순환하지 않습니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` | `string` | — | 선택된 단계의 `id`를 직접 제어합니다. `onValueChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultValue` | `string` | `"100"` | 직접 제어하지 않을 때 처음 선택된 단계의 `id`입니다. `levels`를 직접 정하면 기본값이 없으므로 이 값이나 `value`를 넘깁니다. |
| `onValueChange` | `(detail: ValueChangeDetails<string>) => void` | — | 사용자가 다른 단계를 고르면 `{value}`를 받아 불립니다. `value`는 단계의 `id`이므로 배율은 `levels`에서 같은 `id`의 `percent`를 찾아 씁니다. |
| `levels` | `OneToFive<ResizeLevel>` | 작게 90%, 보통 100%, 조금 크게 110%, 크게 130%, 가장 크게 150%의 5단계 | 선택할 수 있는 단계 목록입니다. 각 항목은 `id`, 화면에 보일 `label`, 배율 `percent`를 가집니다. 1개에서 5개까지 넣습니다. |
| `open` | `boolean` | — | 옵션 목록의 열림 상태를 직접 제어합니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때 처음 열림 상태입니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 목록을 열거나 닫으려 할 때 `{open}`을 받아 불립니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}

export type ControlledValue<T> = {
    value?: T;
    defaultValue?: never;
    onValueChange: (detail: ValueChangeDetails<T>) => void;
} | {
    value?: never;
    defaultValue?: T;
    onValueChange?: (detail: ValueChangeDetails<T>) => void;
};

export interface ValueChangeDetails<T> {
    value: T;
}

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

export interface ResizeLevel {
    id: string;
    label: string;
    percent: number;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/resize.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed`, `selected` |
| `trigger` | `open`, `closed` |
| `current` | — |
| `list` | `open`, `closed` |
| `option` | `selected` |
| `scale-icon` | — |
| `footer` | — |
| `reset` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_10_02.html)
