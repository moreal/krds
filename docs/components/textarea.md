---
title: 'Textarea'
---

# Textarea {#textarea}

**텍스트 영역 (Textarea)** — 여러 줄의 글을 입력받습니다.

## 사용법 {#usage}

- 여러 줄의 텍스트를 입력받을 때 씁니다. 한 줄로 끝나는 값에는 텍스트 입력 필드를 씁니다.
- 글자 수 제한이 있으면 `maxLength`를 지정해 현재 글자 수와 최대 글자 수를 입력 영역 바로 뒤에 보여 줍니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 여러 질문의 답을 한 영역에 받지 않습니다.

## 접근성 {#accessibility}

- `helpId`와 `errorId`가 가리키는 요소는 직접 렌더링합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 입력 영역으로 초점을 옮기거나 벗어납니다. 비활성 상태에서는 건너뜁니다. |
| `Enter` | 줄을 바꿉니다. 폼을 제출하지 않습니다. |
| `↑` / `↓` | 커서를 위아래 줄로 옮깁니다. 내용이 높이를 넘으면 영역 안에서 세로로 스크롤됩니다. |

## 속성 {#props}

### 글자 수 보여 주기 {#props-count}

`maxLength`를 넣으면 쓴 글자 수와 최대 글자 수를 함께 보여 줍니다.

### 높이 바꾸기 {#props-rows}

기대하는 글의 길이에 맞춥니다.

### 잘못된 값 알려 주기 {#props-error}

검사에 걸리면 `invalid`를 켜고, 고치는 방법을 적은 문구를 `errorId`로 연결합니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `value` | `string` | — | 입력 값입니다. 지정하면 값을 직접 관리하는 제어 방식이 됩니다. |
| `defaultValue` | `string` | `""` | 처음 표시할 값입니다. 처음 한 번만 읽으며, 폼을 초기화하면 이 값으로 돌아갑니다. |
| `onValueChange` | `(detail: ValueChangeDetails<string>) => void` | — | 사용자가 값을 바꿀 때 불리며 새 값을 `value`로 받습니다. 한글을 조합하는 도중의 텍스트는 덮어쓰거나 자르지 않습니다. |
| `disabled` | `boolean` | `false` | 입력을 비활성화합니다. 초점을 받지 않고 폼 제출에서도 빠집니다. |
| `readOnly` | `boolean` | `false` | 값을 읽기 전용으로 만듭니다. 초점은 받을 수 있고 폼 제출에도 포함됩니다. |
| `id` | `string` | 자동 생성 | `textarea` 요소의 `id`입니다. 레이블이 이 `id`로 연결되며, 생략하면 자동으로 만듭니다. |
| `name` | `string` | — | 폼을 제출할 때 쓰는 필드 이름입니다. |
| `label` **필수** | `string` | — | 입력 영역 위에 항상 보이는 레이블입니다. 무엇을 입력해야 하는지 알려 줍니다. |
| `required` | `boolean` | `false` | 필수 입력임을 보조 기술에 알리고 브라우저의 필수 값 검사를 적용합니다. |
| `invalid` | `boolean` | `false` | 오류 상태로 표시하고 `aria-invalid`로 알립니다. 이때 `errorId`의 메시지가 설명으로 연결됩니다. |
| `helpId` | `string` | — | 도움말 요소의 `id`입니다. 입력 영역의 설명으로 연결되어 화면 낭독기가 함께 읽습니다. |
| `errorId` | `string` | — | 오류 메시지 요소의 `id`입니다. `invalid`일 때 입력 영역의 설명으로 연결됩니다. |
| `rows` | `number` | `5` | 처음 보이는 줄 수입니다. 입력 영역의 기본 높이를 정합니다. |
| `maxLength` | `number` | — | 입력할 수 있는 최대 글자 수입니다. 지정하면 현재 글자 수 옆에 최대 글자 수를 함께 표시합니다. UTF-16 코드 유닛으로 세므로 이모지 등은 눈에 보이는 글자 수와 다를 수 있습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export type ControlledField<T> = ControlledValue<T> | {
    value: T;
    defaultValue?: never;
    onValueChange?: (detail: ValueChangeDetails<T>) => void;
    disabled: true;
};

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
```

## 스타일링 {#styling}

`@unofficial-krds/styles/textarea.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `disabled`, `readonly`, `invalid`, `focused` |
| `label` | — |
| `control` | `disabled`, `readonly`, `invalid`, `focused` |
| `help` | — |
| `error` | — |
| `count` | `invalid` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_09_02.html)
