---
title: 'Modal'
---

# Modal {#modal}

**모달** — 현재 화면 위에 대화상자를 띄워 확인이나 입력을 받습니다.

## 사용법 {#usage}

- 사용자가 현재 화면에서 벗어나지 않고 반드시 확인하거나 응답해야 하는 내용을 띄울 때 씁니다.
- 사용자가 항상 닫을 수 있어야 합니다. `showCloseButton`을 `false`로 두면 본문이나 `actions`에 닫기 또는 취소 버튼을 직접 넣습니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 흐름을 덜 방해하는 다른 컴포넌트로 해결할 수 있다면 모달을 쓰지 않습니다.
- 여러 단계로 이어지는 절차나 복잡한 흐름은 모달 안에서 진행하지 않고 별도 화면으로 구성합니다.

## 접근성 {#accessibility}

- 제목은 모달의 목적을 알 수 있게 쓰고, `description`에는 짧은 요약만 넣습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 모달 안의 조작 가능한 요소 사이를 순환합니다. 모달 밖으로 나가지 않습니다. |
| `Esc` | 모달을 닫습니다. 안에 열려 있는 셀렉트나 팝오버가 있으면 그것이 먼저 닫힙니다. 한글 조합 중에는 동작하지 않습니다. |
| `Enter` / `Space` | 초점이 있는 버튼을 실행합니다. |

## 속성 {#props}

### 버튼으로 열고 닫기 {#props-open}

열림 상태를 직접 들고 있다가 버튼을 누르면 켭니다.

### 확인 버튼 두기 {#props-actions}

사용자가 결정해야 하면 본문 아래에 버튼을 둡니다.

### 바깥을 눌러 닫기 {#props-outside}

읽기만 하는 안내처럼 실수로 닫혀도 괜찮을 때 켭니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` **필수** | `JSX.Element` | — | 모달의 제목입니다. 화면에 보이며 대화상자의 이름으로 쓰입니다. 비워 둘 수 없습니다. |
| `titleId` | `string` | — | 제목 요소의 `id`입니다. 주지 않으면 자동으로 만듭니다. |
| `description` | `JSX.Element` | — | 제목 아래에 보여 줄 짧은 설명입니다. 있으면 대화상자의 설명으로 연결합니다. |
| `descriptionId` | `string` | — | 설명 요소의 `id`입니다. 주지 않으면 자동으로 만듭니다. |
| `children` | `JSX.Element` | — | 모달의 본문입니다. |
| `actions` | `JSX.Element` | — | 본문 아래에 두는 동작 버튼 영역입니다. |
| `open` | `boolean` | — | 열림 상태를 직접 제어합니다. `onOpenChange`에서 받은 값으로 갱신합니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때 처음 열림 상태입니다. |
| `onOpenChange` | `(details: OpenChangeDetails) => void` | — | 닫기 버튼, `Esc`, 바깥 클릭으로 사용자가 닫으려 할 때 `{open: false}`를 받아 불립니다. `open`을 바깥에서 바꾸는 것으로는 불리지 않습니다. |
| `closeOnOutsideClick` | `boolean` | `false` | `true`이면 모달 바깥 배경을 눌렀을 때 닫습니다. 배경에서 누르기 시작해 배경에서 뗀 경우에만 닫으므로, 안에서 시작한 드래그로는 닫히지 않습니다. |
| `showCloseButton` | `boolean` | `true` | 오른쪽 위의 아이콘 닫기 버튼을 표시합니다. `false`로 두려면 모달 안에 닫기 또는 취소 버튼이 있어야 합니다. |
| `initialFocusId` | `string` | — | 열릴 때 초점을 둘 요소의 `id`입니다. 모달 자체이거나 모달 안의 첫 번째 조작 가능한 요소만 지정할 수 있습니다. 주지 않으면 모달 자체에 초점을 둡니다. |
| `returnFocusId` | `string` | — | 닫힐 때 모달을 연 요소로 초점을 돌려줄 수 없으면 대신 초점을 둘 요소의 `id`입니다. |
| `closeLabel` | `string` | 한국어 `"닫기"`, 영어 `"Close"` | 아이콘 닫기 버튼의 접근 가능한 이름입니다. 주지 않으면 `locale`에 맞는 기본 이름을 씁니다. |
| `locale` | `'ko-KR' \| 'en-US'` | `KrdsProvider`의 `locale`, 없으면 `"ko-KR"` | 모달의 언어입니다. 닫기 버튼의 기본 이름과 `lang` 속성에 반영됩니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/modal.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed` |
| `trigger` | — |
| `backdrop` | `open`, `closed` |
| `content` | `open`, `closed` |
| `title` | — |
| `description` | — |
| `body` | — |
| `actions` | — |
| `close` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_05.html)
