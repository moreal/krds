---
title: 'Favicon'
---

# Favicon {#favicon}

**파비콘** — 브라우저 탭과 즐겨찾기에 표시되는 서비스 아이콘입니다.

## 사용법 {#usage}

- 브라우저 탭, 즐겨찾기, 모바일 홈 화면에서 기관이나 서비스를 알아볼 수 있도록 파비콘을 문서 `head`에 등록할 때 씁니다. 화면에 보이는 요소는 렌더링하지 않습니다.

## 알아 둘 점 {#notes}

- 기본 아이콘은 들어 있지 않습니다. 파일을 직접 배포하고 그 경로를 넘깁니다.

## 접근성 {#accessibility}

- 밝은 배경과 어두운 배경 모두에서 또렷하게 보이는 아이콘을 씁니다.

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `light` **필수** | `IconAsset` | — | 기본으로 쓰는 밝은 테마용 아이콘입니다. 파일 경로 `href`, MIME 타입 `type`, 크기 `sizes`를 넘깁니다. |
| `dark` | `IconAsset` | — | 어두운 테마에서 쓸 아이콘입니다. 넘기면 브라우저의 색상 테마에 따라 `light`와 바꿔 씁니다. |
| `touchIcon` | `IconAsset` | — | 모바일 홈 화면에 추가할 때 쓰는 아이콘입니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface IconAsset {
    href: string;
    type: string;
    sizes: string;
}
```

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_04_14.html)
