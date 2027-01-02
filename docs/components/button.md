---
title: 'Button'
---

# Button {#button}

**버튼** — 제출, 저장, 취소 같은 동작을 실행합니다.

## 사용법 {#usage}

- 제출, 저장, 열기처럼 사용자가 동작을 실행하게 할 때 씁니다.
- 데이터를 제출하는 버튼은 요청이 진행되는 동안 `disabled`로 바꿔 여러 번 눌리지 않게 합니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 다른 화면이나 서비스로 이동하거나 새 탭·창을 여는 용도에는 `Link`를 씁니다.

## 알아 둘 점 {#notes}

- `name`, `value`, `form`, `aria-label` 등 `button` 요소의 기본 속성을 그대로 넘길 수 있습니다.

## 접근성 {#accessibility}

- 레이블 텍스트, `aria-label`, `aria-labelledby` 중 하나로 접근 가능한 이름을 반드시 줍니다. 이름이 없으면 오류가 납니다.
- `icon`은 이름에 포함되지 않습니다. 뜻은 레이블로 전달합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Enter` | 버튼을 실행합니다. |
| `Space` | 키를 뗄 때 버튼을 실행합니다. |

## 속성 {#props}

### 중요도에 맞는 모양 고르기 {#props-variant}

한 화면에서 가장 중요한 동작 하나에만 `primary`를 씁니다.

### 크기 바꾸기 {#props-size}

나란히 놓는 버튼은 크기를 맞춥니다.

### 폼 제출하기 {#props-submit}

폼 안에 두고 `type`을 `submit`으로 바꾸면 누를 때 폼을 제출합니다.

### 누를 수 없게 하기 {#props-disabled}

아직 할 수 없는 동작을 막습니다. 왜 누를 수 없는지는 버튼 가까이에 글로 적습니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'tertiary' \| 'text' \| 'icon'` | `"primary"` | 버튼의 모양과 강조 수준입니다. `icon`은 아이콘만 보이는 모양이며 접근 가능한 이름이 따로 필요합니다. |
| `size` | `'xsmall' \| 'small' \| 'medium' \| 'large' \| 'xlarge'` | `"medium"` | 버튼의 크기입니다. |
| `type` | `'button' \| 'submit' \| 'reset'` | `"button"` | 폼 안에서의 동작입니다. `submit`은 폼을 제출하고 `reset`은 폼을 초기화합니다. 기본값인 `button`은 폼에 아무 영향도 주지 않습니다. |
| `disabled` | `boolean` | `false` | 버튼을 비활성화합니다. 비활성 버튼은 초점을 받지 않고 `onClick`도 불리지 않습니다. |
| `icon` | `JSX.Element` | — | 레이블 뒤에 표시하는 장식 아이콘입니다. 화면 낭독기는 읽지 않습니다. |
| `children` | `JSX.Element` | — | 버튼의 레이블입니다. 이 내용이 버튼의 접근 가능한 이름이 됩니다. |
| `onClick` | `JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>` | — | 버튼을 클릭하거나 `Enter`, `Space`로 실행할 때 한 번 불립니다. 브라우저의 클릭 이벤트를 받습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/button.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `disabled` |
| `label` | — |
| `icon` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_05_02.html)
