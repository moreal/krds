---
title: 'Accessible multimedia'
---

# Accessible multimedia {#accessible-multimedia}

**접근 가능한 미디어** — 자막, 원고, 조작 버튼을 갖춘 영상·음성 재생기입니다.

## 사용법 {#usage}

- 오디오나 비디오를 캡션, 원고, 화면 해설, 수어 같은 대체 정보와 함께 제공할 때 씁니다.
- 미디어 종류에 맞는 대체 정보를 준비합니다. 오디오에는 캡션 또는 원고, 소리 없는 비디오에는 화면 해설 또는 설명적 원고, 소리와 화면이 함께 있는 멀티미디어에는 여러 대체 정보를 함께 제공합니다.

## 접근성 {#accessibility}

- 캡션에는 대사뿐 아니라 말하는 사람과 의미 있는 효과음도 넣습니다.
- 꼭 확인해야 하는 정보를 담은 미디어라면 수어 제공을 검토합니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 재생 컨트롤, 원고 링크, 수어 영상 링크 사이를 차례로 이동합니다. |
| `Enter` / `Space` | 초점이 있는 재생 컨트롤을 실행합니다. 링크는 `Enter`로 엽니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `media` **필수** | `{kind: 'audio'; src: string; type: string; poster?: never} \| {kind: 'silent-video'; src: string; type: string; poster?: string} \| {kind: 'multimedia'; src: string; type: string; poster?: string}` | — | 재생할 미디어입니다. `kind`로 오디오(`audio`), 소리 없는 비디오(`silent-video`), 멀티미디어(`multimedia`)를 구분하고 `src`와 `type`으로 파일을 지정합니다. `poster`는 비디오의 대표 이미지입니다. |
| `captionTracks` | `readonly MediaTrack[] \| NonEmptyList<MediaTrack>` | — | 캡션 트랙 목록입니다. 항목마다 파일 주소 `src`, 언어 `lang`, 플레이어 메뉴에 보일 이름 `label`을 넣습니다. |
| `descriptionTrack` | `MediaTrack` | — | 화면 해설 트랙입니다. 시각 정보를 설명하는 트랙의 `src`, `lang`, `label`을 넣습니다. |
| `transcript` **필수** | `{content: string; href?: never} \| {href: string; content?: never}` | — | 미디어 아래에 함께 제공하는 원고입니다. `content`를 주면 본문을 그대로 보여 주고, `href`를 주면 원고 페이지로 가는 '원고 읽기' 링크를 보여 줍니다. |
| `signLanguageSource` | `string` | — | 수어 영상의 주소입니다. 넣으면 대체 정보 영역에 '수어 영상' 링크를 표시합니다. |
| `title` **필수** | `string` | — | 미디어의 제목입니다. 대체 정보 영역의 이름('{title} 대체 정보')에도 쓰이므로, 한 페이지에 미디어가 여럿이면 서로 다르게 짓습니다. |
| `controls` | `true` | `true` | 브라우저 기본 재생 컨트롤은 항상 표시됩니다. `true` 말고 다른 값은 줄 수 없습니다. |
| `autoplay` | `false` | `false` | 미디어는 자동으로 재생되지 않습니다. `false` 말고 다른 값은 줄 수 없습니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface MediaTrack {
    src: string;
    lang: string;
    label: string;
}

export type NonEmptyList<T> = readonly [
    T,
    ...T[]
];
```

## 스타일링 {#styling}

`@unofficial-krds/styles/accessible-media.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | `playing`, `paused`, `ended`, `error` |
| `media` | `playing`, `paused`, `ended`, `error` |
| `caption-track` | — |
| `alternatives` | — |
| `transcript` | — |
| `description` | — |
| `sign-language` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_11_01.html)
