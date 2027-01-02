---
title: 'Checkbox'
---

# Checkbox {#checkbox}

**체크박스** — 여러 선택지 가운데 원하는 만큼 고르게 합니다.

## 사용법 {#usage}

- 옵션 목록에서 여러 개를 고를 수 있을 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 하나만 골라야 하면 `RadioGroup`을 씁니다.
- 고르는 즉시 적용되는 설정에는 `Switch`를 씁니다.

## 접근성 {#accessibility}

- 여러 체크박스를 묶을 때는 `fieldset`과 `legend`로 감싸 그룹의 목적을 알려 줍니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 체크박스 사이를 차례로 이동합니다. |
| `Space` | 초점이 있는 체크박스를 체크하거나 해제합니다. |

## 속성 {#props}

### 동의받기 {#props-basic}

항목 하나를 켜고 끕니다. 꼭 동의해야 하면 `required`를 켭니다.

### 체크하지 않았다고 알려 주기 {#props-error}

제출할 때 빠진 것을 알려 줍니다. 문구의 `id`를 `errorId`에 넣으면 화면 낭독기가 함께 읽습니다.

### 일부만 골랐다고 표시하기 {#props-indeterminate}

전체 선택 체크박스에서 아래 항목 중 일부만 골랐을 때 씁니다.

### 칩 모양으로 바꾸기 {#props-chip}

짧은 조건을 여러 개 늘어놓고 고를 때 씁니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` | `boolean` | — | 체크 여부를 직접 제어할 때 넘깁니다. 넘기면 `onCheckedChange`에서 받은 값을 반영해야 화면이 바뀝니다. |
| `defaultChecked` | `boolean` | `false` | 직접 제어하지 않을 때의 초기 체크 여부입니다. 처음 한 번만 읽습니다. |
| `onCheckedChange` | `(detail: {checked: boolean}) => void` | — | 사용자가 체크박스를 토글할 때 한 번 불리며 `{checked}`를 받습니다. 속성 변경이나 폼 초기화로 값이 바뀔 때는 불리지 않습니다. |
| `disabled` | `boolean` | `false` | `true`이면 조작할 수 없고 폼 제출에서도 빠집니다. |
| `id` | `string` | 자동 생성 | 체크박스 입력 요소의 `id`입니다. 생략하면 자동으로 만들어 레이블과 연결합니다. |
| `name` | `string` | — | 폼을 제출할 때 쓰는 필드 이름입니다. |
| `label` **필수** | `string` | — | 체크박스 옆에 보이는 레이블입니다. 누르면 체크박스가 토글됩니다. |
| `required` | `boolean` | `false` | `true`이면 체크해야 폼을 제출할 수 있습니다. |
| `invalid` | `boolean` | `false` | `true`이면 오류 상태로 표시하고 화면 낭독기에도 오류로 알립니다. |
| `helpId` | `string` | — | 도움말 요소의 `id`입니다. 체크박스의 설명으로 연결합니다. |
| `errorId` | `string` | — | 오류 메시지 요소의 `id`입니다. 체크박스의 설명으로 연결합니다. |
| `indeterminate` | `boolean` | `false` | `true`이면 일부 선택 상태로 표시합니다. 전체 선택 체크박스에서 하위 옵션의 선택 상태를 보고 직접 계산해 넘깁니다. 비활성 하위 옵션은 계산에서 뺍니다. |
| `value` | `string` | `"on"` | 체크된 상태로 폼을 제출할 때 보내는 값입니다. |
| `appearance` | `'default' \| 'chip'` | `"default"` | `default`는 일반 체크박스, `chip`은 칩 모양으로 표시합니다. |
| `size` | `'medium' \| 'large'` | `"medium"` | 체크박스와 레이블의 크기입니다. `medium` 또는 `large`입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/checkbox.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `checked`, `unchecked`, `mixed`, `disabled`, `invalid` |
| `control` | `checked`, `unchecked`, `mixed`, `disabled`, `invalid` |
| `label` | — |
| `legend` | — |
| `help` | — |
| `error` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_06_02.html)
