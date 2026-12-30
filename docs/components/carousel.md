---
title: 'Carousel'
---

# Carousel {#carousel}

**캐러셀** — 여러 콘텐츠를 한 자리에서 차례로 넘겨 보여 줍니다.

## 사용법 {#usage}

- 관련 있는 콘텐츠 여러 개를 한 영역에서 넘겨 보게 할 때 씁니다.

### 쓰지 않는 경우 {#when-not-to-use}

- 중요한 정보에는 쓰지 않습니다.

## 접근성 {#accessibility}

- 동작 줄이기 설정을 켠 사용자에게는 자동 재생하지 않습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 정지·재생 버튼, 이동 버튼, 위치 표시, 보이는 슬라이드 안의 요소를 차례로 이동합니다. 초점이 캐러셀 안으로 들어오면 자동 재생이 멈춥니다. |
| `Enter` / `Space` | 초점이 있는 버튼을 실행합니다. 이전·다음 슬라이드로 넘기거나 자동 재생을 멈추고 다시 시작합니다. |
| `←` / `→` | 위치 표시에 초점이 있을 때 이전이나 다음 슬라이드로 넘깁니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `items` **필수** | `readonly {id: string; label: string; content: string}[]` | — | 슬라이드 목록입니다. 항목마다 고유한 `id`, 슬라이드 이름 `label`, 표시할 `content`를 넣습니다. 항목이 하나뿐이면 이동 버튼과 위치 표시, 재생 버튼을 모두 숨깁니다. |
| `index` | `number` | — | 현재 슬라이드의 순번을 직접 제어합니다. 넘기면 `onIndexChange`에서 받은 값으로 갱신해야 합니다. 자동 재생으로 넘어갈 때도 마찬가지입니다. |
| `defaultIndex` | `number` | `0` | 처음에 보여 줄 슬라이드의 순번입니다. 상태를 직접 제어하지 않을 때 씁니다. |
| `onIndexChange` | `(detail: {index: number; reason: 'previous' \| 'next' \| 'indicator' \| 'swipe' \| 'timer'}) => void` | — | 슬라이드를 바꾸려 할 때 불립니다. 옮겨 갈 `index`와 `reason`을 받습니다. `reason`은 이전·다음 버튼이면 `previous`·`next`, 위치 표시를 누르면 `indicator`, 밀어서 넘기면 `swipe`, 자동 재생이면 `timer`입니다. |
| `layout` | `'single' \| 'multiple'` | `"single"` | 한 번에 슬라이드 하나만 보여 줄지(`single`) 두 개 이상을 나란히 보여 줄지(`multiple`) 정합니다. `multiple`이어도 좁은 화면에서는 하나만 보여 줍니다. |
| `intervalMs` | `number` | `6000` | 자동 재생에서 다음 슬라이드로 넘어가기까지의 시간(밀리초)입니다. |
| `autoplay` | `boolean` | `false` | 처음부터 자동으로 넘기기 시작할지 정합니다. 처음 한 번만 읽습니다. |
| `playing` | `boolean` | — | 자동 재생 여부를 직접 제어합니다. `true`여도 사용자가 정지했거나 캐러셀 위에 포인터나 초점이 있으면 넘어가지 않습니다. |
| `defaultPlaying` | `boolean` | `autoplay` 값 | 처음에 자동 재생을 켤지 정합니다. `playing`으로 직접 제어하지 않을 때 씁니다. |
| `onPlayingChange` | `(detail: {playing: boolean; reason: 'play' \| 'stop' \| 'navigation'}) => void` | — | 사용자가 자동 재생을 켜거나 끄려 할 때 불립니다. 바뀔 `playing` 값과 `reason`을 받습니다. `reason`은 재생 버튼이면 `play`, 정지 버튼이면 `stop`, 슬라이드를 직접 넘겨 멈춘 경우 `navigation`입니다. |
| `loop` | `boolean` | `false` | `true`로 두면 마지막 슬라이드 다음에 첫 슬라이드로 이어집니다. `false`이면 자동 재생도 마지막 슬라이드에서 멈춥니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

## 스타일링 {#styling}

`@unofficial-krds/styles/carousel.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `active`, `hidden`, `playing`, `paused`, `disabled` |
| `viewport` | `playing`, `paused` |
| `list` | — |
| `slide` | `active`, `hidden` |
| `previous` | `disabled` |
| `next` | `disabled` |
| `indicators` | — |
| `indicator` | `active` |
| `position` | — |
| `play-pause` | `playing`, `paused`, `disabled` |
| `stop-intent` | `paused`, `disabled` |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_09.html)
