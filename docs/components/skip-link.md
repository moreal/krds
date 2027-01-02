---
title: 'Skip link'
---

# Skip link {#skip-link}

**건너뛰기 링크** — 키보드 사용자가 반복되는 영역을 지나 본문으로 바로 이동하게 합니다.

## 사용법 {#usage}

- 키보드나 화면 낭독기 사용자가 헤더와 메뉴처럼 페이지마다 반복되는 영역을 건너뛰고 본문으로 바로 갈 수 있게 할 때 씁니다.
- 문서의 가장 첫 요소로, 마스트헤드와 헤더보다 앞에 둡니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 내비게이션 없이 단일 화면으로 된 페이지처럼 페이지마다 반복되는 영역이 없는 곳에는 쓰지 않습니다.

## 알아 둘 점 {#notes}

- React에서는 따로 내보내지 않습니다. [`PageFrame`](../compatibility/README.md#react-page-frame)이 첫 링크를 본문에 연결하고, 더 필요한 링크는 `extraSkipLinks`로 받습니다.
- Lit처럼 목적지가 Shadow DOM 안에 있으면 링크로 찾을 수 없습니다. 건너뛰기 링크와 같은 루트 안이나 light DOM에 둡니다.

## 접근성 {#accessibility}

- `targetId`가 가리키는 요소는 직접 준비합니다. 변하지 않는 `id`를 가진 본문 영역이나 제목을 목적지로 씁니다.
- 고정 헤더가 있다면 이동한 목적지가 헤더에 가려지지 않게 합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` | 페이지에서 처음 누르면 건너뛰기 링크로 초점이 이동하고, 숨겨져 있던 링크가 나타납니다. |
| `Enter` | 목적지로 스크롤하고 키보드 초점도 목적지로 옮깁니다. 이어서 `Tab`을 누르면 목적지 안의 첫 번째 상호작용 요소로 이동합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `links` **필수** | `readonly {id: string; label: string; targetId: string}[]` | — | 건너뛰기 링크 목록입니다. 각 항목의 `label`은 링크 문구이고, `targetId`는 같은 문서 안에서 이동할 요소의 `id`입니다. |
| `visibility` | `'focus-revealed' \| 'visible'` | `"focus-revealed"` | `focus-revealed`는 평소에는 숨겨 두었다가 키보드 초점을 받을 때 링크를 보여 줍니다. `visible`은 링크를 항상 보여 줍니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/skip-link.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `focus-visible` |
| `list` | — |
| `item` | — |
| `link` | `focus-visible` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_03_01.html)
