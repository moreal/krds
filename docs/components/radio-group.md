---
title: 'Radio button'
---

# Radio button {#radio-button}

**라디오 버튼** — 여러 선택지 가운데 하나만 고르게 합니다.

## 사용법 {#usage}

- 여러 선택지 가운데 하나만 고르게 할 때 씁니다.
- 한 번 고르면 선택을 취소할 수 없으므로, 필수가 아닌 항목에는 “해당 없음”이나 “잘 모름” 같은 선택지를 `options`에 직접 넣습니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 여러 개를 고를 수 있어야 하면 `Checkbox`를 씁니다.
- 선택지가 7개를 넘고 사용자에게 익숙한 목록이면 `NativeSelect`나 콤보 상자를 먼저 검토합니다.

## 접근성 {#accessibility}

- `helpId`와 `errorId`가 가리키는 요소는 직접 렌더링합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 그룹 안의 라디오 버튼을 하나씩 차례로 이동합니다. 초점만 옮기며 선택은 바뀌지 않습니다. 비활성 항목은 건너뜁니다. |
| `↓` / `→` | 다음 라디오 버튼으로 초점을 옮기고 선택합니다. 마지막 항목에서는 첫 항목으로 돌아갑니다. |
| `↑` / `←` | 이전 라디오 버튼으로 초점을 옮기고 선택합니다. 첫 항목에서는 마지막 항목으로 돌아갑니다. |
| `Space` | 초점이 있는 라디오 버튼을 선택합니다. |

## 속성 {#props}

### 하나만 고르게 하기 {#props-options}

선택지를 모두 보여 주고 그중 하나를 고르게 합니다.

### 처음 고른 값 정하기 {#props-default}

많은 사람이 고르는 값이 있으면 미리 골라 둡니다.

### 고르지 않았다고 알려 주기 {#props-error}

그룹 전체를 오류로 표시하고 문구를 연결합니다.

### 고를 수 없는 선택지 표시하기 {#props-disabled-option}

지금 고를 수 없는 선택지도 지우지 않고 보여 줄 수 있습니다.

### 칩 모양으로 바꾸기 {#props-chip}

선택지의 글자가 짧을 때 씁니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | 선택된 값을 직접 제어합니다. `null`은 아무것도 선택하지 않은 상태입니다. `onValueChange`에서 받은 값으로 갱신해야 선택이 바뀝니다. |
| `defaultValue` | `string \| null` | `null` | 직접 제어하지 않을 때 처음 선택 값입니다. |
| `onValueChange` | `(detail: ValueChangeDetails<string \| null>) => void` | — | 사용자가 다른 선택지를 고르면 `{value}`를 받아 불립니다. 이미 선택된 항목을 다시 누르거나 `value`를 바깥에서 바꿀 때는 불리지 않습니다. |
| `disabled` | `boolean` | `false` | `true`이면 그룹 전체를 조작할 수 없고 폼 제출 값에서도 빠집니다. |
| `id` | `string` | — | 그룹 전체를 감싸는 `fieldset`의 `id`입니다. |
| `name` | `string` | — | 폼을 제출할 때 쓰는 이름입니다. 그룹 안의 모든 라디오 버튼이 같은 이름을 씁니다. 주지 않으면 자동으로 만든 이름을 씁니다. |
| `label` **필수** | `string` | — | 그룹 레이블입니다. 무엇을 고르는지 알려 주며 `legend`로 표시합니다. |
| `required` | `boolean` | `false` | 필수 항목으로 만듭니다. 아무것도 고르지 않으면 폼이 제출되지 않습니다. |
| `invalid` | `boolean` | `false` | 그룹을 오류 상태로 표시합니다. 오류 내용은 `errorId`가 가리키는 문구로 알려 줍니다. |
| `helpId` | `string` | — | 도움말 문구 요소의 `id`입니다. 그룹의 설명으로 연결합니다. |
| `errorId` | `string` | — | 오류 문구 요소의 `id`입니다. `invalid`일 때 그룹의 설명으로 연결합니다. |
| `options` **필수** | `readonly RadioGroupOption[]` | — | 선택지 목록입니다. 각 항목은 `value`, `label`과 선택적인 `disabled`, `id`를 가집니다. `value`는 서로 달라야 하며, `id`를 주면 해당 라디오 버튼의 `id`로 씁니다. |
| `size` | `'medium' \| 'large'` | `"medium"` | 라디오 버튼과 레이블의 크기입니다. `medium` 또는 `large`입니다. |
| `appearance` | `'default' \| 'chip'` | `"default"` | `chip`으로 두면 선택지를 칩 모양으로 표시합니다. 동작은 일반 라디오 버튼과 같습니다. |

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

export interface RadioGroupOption extends SelectOption {
    id?: string;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/radio-group.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `checked`, `unchecked`, `disabled`, `invalid` |
| `legend` | — |
| `item` | `checked`, `unchecked`, `disabled`, `invalid` |
| `control` | `checked`, `unchecked`, `disabled`, `invalid` |
| `label` | — |
| `help` | — |
| `error` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_06_01.html)
