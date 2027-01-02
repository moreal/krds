---
title: 'Select'
---

# Select {#select}

**셀렉트** — 펼침 목록에서 하나를 고르게 합니다.

## 사용법 {#usage}

- 여러 선택지 가운데 하나를 고르게 할 때 씁니다.
- 아직 고르지 않은 상태가 필요하면 값이 빈 문자열인 안내용 옵션을 `options`의 맨 앞에 직접 넣습니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 선택지를 서로 비교하며 골라야 하거나 빠르게 고르는 것이 중요하면 `RadioGroup`을 씁니다.
- 여러 개를 동시에 골라야 하면 `Checkbox`나 다중 선택이 되는 드롭다운을 씁니다.
- 선택지가 20개를 넘으면 콤보 상자를 쓰거나 셀렉트 여러 개로 나눕니다.

## 알아 둘 점 {#notes}

- `form` 같은 `select` 요소의 기본 속성을 그대로 넘길 수 있습니다.

## 접근성 {#accessibility}

- 레이블을 숨겨야 하면 `aria-label`이나 `aria-labelledby`로 반드시 이름을 줍니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 셀렉트로 초점을 옮기거나 벗어납니다. |
| 화살표 키, `Enter`, `Space`, `Esc`, 글자 입력 | 목록을 열고 닫고 옵션을 고르는 동작은 브라우저와 운영체제의 기본 동작을 따르므로 환경마다 조금씩 다를 수 있습니다. |

## 속성 {#props}

### 선택지 넣기 {#props-options}

선택지는 `options`에 적은 순서대로 나옵니다. 따로 정하지 않으면 첫 번째 선택지가 골라져 있습니다.

### 직접 고르게 하기 {#props-placeholder}

미리 고른 값을 그대로 제출하지 않게 하려면 빈 값을 첫 선택지로 두고 `required`를 켭니다.

### 처음 고른 값 정하기 {#props-default}

이미 아는 값이 있으면 미리 골라 둡니다.

### 고를 수 없는 선택지 표시하기 {#props-disabled-option}

지금 고를 수 없는 선택지도 지우지 않고 보여 줄 수 있습니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `options` **필수** | `SelectOption[]` | — | 선택지 목록입니다. 각 항목은 `value`, `label`, 선택적인 `disabled`를 가지며 `value`는 서로 달라야 합니다. 적은 순서대로 표시합니다. |
| `value` | `string` | — | 선택된 값을 직접 제어합니다. `options`에 있는 값이어야 합니다. `onValueChange`에서 받은 값으로 갱신해야 선택이 바뀝니다. |
| `defaultValue` | `string` | 비활성이 아닌 첫 번째 옵션의 값 | 직접 제어하지 않을 때 처음 선택 값입니다. `options`에 있는 값이어야 합니다. |
| `label` | `JSX.Element` | — | 컨트롤 위에 보이는 레이블입니다. 생략하려면 `aria-label`이나 `aria-labelledby`를 대신 줍니다. |
| `hint` | `JSX.Element` | — | 컨트롤 아래에 보여 주는 도움말입니다. 오류 상태에서도 숨기지 않습니다. |
| `error` | `JSX.Element` | — | 컨트롤 아래에 보여 주는 오류 문구입니다. |
| `invalid` | `boolean` | `false` | 오류 상태로 표시하고 `aria-invalid="true"`를 설정합니다. |
| `size` | `'small' \| 'medium' \| 'large'` | `"medium"` | 컨트롤의 크기입니다. |
| `onValueChange` | `(details: ValueChangeDetails<string>) => void` | — | 사용자가 다른 옵션을 골랐을 때 `{value}`를 받아 한 번 불립니다. 이미 선택된 옵션을 다시 고르거나 `value`를 바깥에서 바꿀 때는 불리지 않습니다. |
| `id` | `string` | 자동 생성 | `select` 요소의 `id`입니다. 주지 않으면 자동으로 만들어 레이블과 연결합니다. |
| `name` | `string` | — | 폼을 제출할 때 쓰는 이름입니다. |
| `required` | `boolean` | `false` | 필수 항목으로 만듭니다. 빈 값이 선택된 채로는 폼이 제출되지 않습니다. |
| `disabled` | `boolean` | `false` | `true`이면 조작할 수 없고 폼 제출 값에서도 빠집니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/native-select.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `disabled`, `invalid` |
| `label` | — |
| `control` | `disabled`, `invalid` |
| `hint` | — |
| `error` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_06_03.html)
