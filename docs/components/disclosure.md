---
title: 'Disclosure'
---

# Disclosure {#disclosure}

**디스클로저** — 덜 중요한 보충 내용을 접어 두었다가 필요할 때 펼쳐 보여 줍니다.

## 사용법 {#usage}

- 여러 섹션으로 이루어진 화면에서 부가 안내나 이미지 설명 같은 보충 정보를 접어 둘 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 오류 메시지나 꼭 봐야 하는 정보는 넣지 않습니다.
- 표의 셀 안에서는 쓰지 않습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 디스클로저 버튼으로 초점을 옮깁니다. |
| `Enter` / `Space` | 콘텐츠를 펼치거나 접습니다. 초점은 버튼에 남습니다. |

## 속성 {#props}

### 설명 하나를 접어 두기 {#props-content}

본문을 읽는 데 꼭 필요하지 않은 설명을 접어 둡니다.

### 처음부터 펼쳐 두기 {#props-first-open}

먼저 보여 주고, 다 읽은 사람이 접게 합니다.

### 모든 속성 {#all-props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 펼침 상태를 직접 제어할 때 넘깁니다. 넘기면 `onOpenChange`에서 받은 값을 반영해야 펼쳐지거나 접힙니다. |
| `defaultOpen` | `boolean` | `false` | 직접 제어하지 않을 때의 초기 펼침 상태입니다. |
| `onOpenChange` | `(detail: OpenChangeDetails) => void` | — | 사용자가 버튼을 눌러 펼치거나 접으려 할 때 한 번 불리며 `{open}`을 받습니다. |
| `label` **필수** | `string` | — | 버튼에 보이는 텍스트입니다. 펼쳤을 때 나올 내용을 짐작할 수 있게 씁니다. |
| `contentId` **필수** | `string` | — | 펼쳐지는 콘텐츠 영역의 `id`입니다. 버튼과 콘텐츠를 연결하는 데 씁니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface OpenChangeDetails {
    open: boolean;
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/disclosure.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `open`, `closed` |
| `trigger` | `open`, `closed` |
| `icon` | — |
| `content` | `open`, `closed` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_04.html)
