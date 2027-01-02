---
title: 'Toggle switch'
---

# Toggle switch {#toggle-switch}

**토글 스위치** — 설정 하나를 켜거나 끕니다.

## 사용법 {#usage}

- 알림 표시 여부처럼 켜짐과 꺼짐 두 상태뿐인 설정을 바꾸고, 그 결과가 즉시 반영될 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 별도의 제출이나 적용 단계가 있어야 반영되는 선택에는 `Checkbox`나 `RadioGroup`을 씁니다.
- 서로 배타적인 선택지가 셋 이상이거나 두 상태가 서로 반대가 아니면 `RadioGroup`을 씁니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 스위치로 초점을 옮기거나 스위치에서 벗어납니다. |
| `Space` | 스위치를 켜거나 끕니다. |

## 속성 {#props}

### 처음부터 켜 두기 {#props-default}

이미 켜진 설정을 보여 줍니다.

### 무엇이 달라지는지 알려 주기 {#props-help}

켰을 때 생기는 일을 아래에 적고 `helpId`로 연결합니다.

### 바꿀 수 없게 하기 {#props-disabled}

지금 바꿀 수 없는 설정을 보여 줍니다.

### 크기 바꾸기 {#props-size}

같은 목록에서는 한 가지 크기만 씁니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `checked` | `boolean` | — | 켜짐 상태를 직접 제어할 때 넘깁니다. 넘기면 `onCheckedChange`에서 값을 바꿔야 화면이 바뀝니다. |
| `defaultChecked` | `boolean` | `false` | 상태를 직접 제어하지 않을 때의 처음 상태입니다. |
| `onCheckedChange` | `(detail: {checked: boolean}) => void` | — | 사용자가 스위치를 전환할 때 한 번 불리고, 바뀔 `checked` 값을 받습니다. 설정을 바로 적용하는 곳입니다. |
| `disabled` | `boolean` | `false` | `true`이면 스위치를 조작할 수 없습니다. |
| `id` | `string` | 자동 생성 | 스위치 입력 요소의 `id`입니다. 생략하면 자동으로 만들어 레이블과 연결합니다. |
| `name` | `string` | — | 폼으로 제출할 때 쓰는 필드 이름입니다. |
| `label` **필수** | `string` | — | 스위치가 무엇을 켜고 끄는지 알려 주는 레이블입니다. 레이블을 눌러도 스위치가 전환됩니다. |
| `required` | `boolean` | `false` | 폼을 제출하려면 스위치가 켜져 있어야 함을 나타냅니다. |
| `invalid` | `boolean` | `false` | 현재 값이 유효하지 않음을 보조 기술에 알리고, `errorId`의 오류 문구를 설명으로 연결합니다. |
| `helpId` | `string` | — | 도움말 요소의 `id`입니다. 스위치에 초점이 가면 화면 낭독기가 그 도움말을 함께 읽습니다. |
| `errorId` | `string` | — | 오류 문구 요소의 `id`입니다. `invalid`일 때만 스위치의 설명으로 연결됩니다. |
| `value` | `string` | `"on"` | 켜져 있을 때 폼으로 제출되는 값입니다. |
| `size` | `'medium' \| 'large'` | `"medium"` | 스위치 크기입니다. `medium` 또는 `large`입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/switch.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `checked`, `unchecked`, `disabled` |
| `control` | `checked`, `unchecked`, `disabled` |
| `label` | — |
| `help` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_06_07.html)
