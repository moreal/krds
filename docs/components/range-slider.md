---
title: 'Range slider'
---

# Range slider {#range-slider}

**범위슬라이드** — 막대를 움직여 범위 안의 값을 고르게 합니다.

## 사용법 {#usage}

- 볼륨, 밝기, 글자 크기, 선호도처럼 정확한 수치보다 범위 안에서의 상대적인 값을 고르게 할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 정확한 수치나 단위를 입력받아야 하면 쓰지 않습니다.
- 켜기/끄기나 낮음/보통/높음처럼 몇 개 중 하나를 빠르게 고르는 경우에는 쓰지 않습니다.

## 접근성 {#accessibility}

- 단위가 있으면 `valueText`로 붙여 화면 낭독기도 같은 값을 읽게 합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 슬라이더 핸들로 초점을 옮기거나 벗어납니다. |
| 화살표 키 | 값을 한 `step`씩 줄이거나 늘립니다. |
| `Home` / `End` | 최솟값 또는 최댓값으로 이동합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` | `number` | — | 현재 값을 직접 제어합니다. `onValueChange`에서 받은 값으로 갱신해야 합니다. |
| `defaultValue` | `number` | `min` 값 | 직접 제어하지 않을 때 처음 값입니다. |
| `onValueChange` | `(detail: ValueChangeDetails<number>) => void` | — | 드래그, 트랙 클릭, 키보드로 값이 바뀔 때마다 `{value}`를 받아 불립니다. 드래그하는 동안에는 값이 바뀔 때마다 여러 번 불리고, 손을 뗄 때 따로 불리지는 않습니다. |
| `disabled` | `boolean` | `false` | `true`이면 조작할 수 없고 폼 제출 값에서도 빠집니다. |
| `id` | `string` | 자동 생성 | 슬라이더 입력의 `id`입니다. 주지 않으면 자동으로 만들어 레이블과 연결합니다. |
| `name` | `string` | — | 폼을 제출할 때 쓰는 이름입니다. |
| `label` **필수** | `string` | — | 어떤 값을 고르는지 알려 주는 레이블입니다. 항상 화면에 보입니다. |
| `invalid` | `boolean` | `false` | 입력값에 오류가 있는 상태로 표시합니다. 오류 내용은 `errorId`가 가리키는 문구로 알려 줍니다. |
| `helpId` | `string` | — | 도움말 문구 요소의 `id`입니다. 화면 낭독기가 컨트롤과 함께 읽도록 설명으로 연결합니다. |
| `errorId` | `string` | — | 오류 문구 요소의 `id`입니다. `invalid`일 때 설명으로 연결합니다. |
| `min` | `number` | `0` | 고를 수 있는 가장 작은 값입니다. 트랙 끝에 표시합니다. |
| `max` | `number` | `100` | 고를 수 있는 가장 큰 값입니다. 트랙 끝에 표시합니다. |
| `step` | `number` | `10` | 한 단계의 크기입니다. 값은 `min`에서 `step` 간격으로만 고를 수 있습니다. |
| `valueText` | `(value: number) => string` | — | 값을 받아 표시할 문구를 돌려줍니다. 단위를 붙일 때 쓰며, 화면에 보이는 현재 값과 화면 낭독기가 읽는 값에 함께 적용됩니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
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

export interface FieldContract {
    id?: string;
    name?: string;
    label: string;
    disabled?: boolean;
    required?: boolean;
    invalid?: boolean;
    helpId?: string;
    errorId?: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/range-slider.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `disabled`, `dragging` |
| `label` | — |
| `control` | `disabled`, `dragging` |
| `track` | `disabled`, `dragging` |
| `range` | `disabled` |
| `thumb` | `disabled`, `dragging` |
| `output` | — |
| `minimum` | — |
| `maximum` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_12_01.html)
