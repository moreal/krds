---
title: 'Footer'
---

# Footer {#footer}

**푸터** — 기관 연락처, 관련 링크, 저작권 고지를 담는 페이지 하단 영역입니다.

## 사용법 {#usage}

- 서비스 운영 주체, 연락처, 정책 링크, 저작권 정보를 페이지 맨 아래에 모아 보여 줄 때 씁니다.
- 개인정보 처리방침 링크는 반드시 넣습니다.

## 알아 둘 점 {#notes}

- React에서는 따로 내보내지 않습니다. 같은 값을 [`PageFrame`](../compatibility/README.md#react-page-frame)의 `footer`로 넘기고, 운영기관 정보는 `institution`으로 넘깁니다.
- 본문이 짧을 때 푸터를 화면 맨 아래에 붙이는 일은 페이지 레이아웃에서 처리합니다.

## 접근성 {#accessibility}

- 로고가 이미지라면 `serviceLogo.alt`에 서비스나 기관 이름을 대체 텍스트로 넣습니다.

## 키보드 조작 {#keyboard}

| 키 | 동작 |
| --- | --- |
| `Tab` / `Shift+Tab` | 푸터 안의 링크 사이를 차례로 이동합니다. |
| `Enter` | 초점이 있는 링크로 이동합니다. |

## 속성 {#props}

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `serviceLogo` **필수** | `LogoData` | — | 서비스 로고 이미지입니다. `src`와 대체 텍스트 `alt`를 함께 넘깁니다. |
| `contacts` **필수** | `readonly {label: string; href?: string; text: string}[]` | — | 주소, 전화번호, 이메일 같은 연락처 목록입니다. 항목마다 `label`과 표시할 `text`를 넘기고, `href`에 `tel:`이나 `mailto:` 주소를 주면 바로 연결되는 링크가 됩니다. |
| `utilityLinks` **필수** | `readonly LinkData[]` | — | 오시는 길, 관련 기관, 소셜 채널처럼 자주 찾는 링크 목록입니다. `target`이 `_blank`인 링크에는 레이블 뒤에 '(새 창 열림)'을 붙입니다. |
| `privacyPolicy` **필수** | `PrivacyPolicyLink` | — | 개인정보 처리방침 링크입니다. `href`만 넘기면 레이블은 '개인정보 처리방침'이 되고, 다른 정책 링크보다 눈에 띄게 표시합니다. 외국어 화면에서는 `label`로 레이블을 바꿉니다. |
| `policyLinks` **필수** | `readonly LinkData[]` | — | 웹 접근성 정책, 이용약관 같은 그 밖의 정책 링크 목록입니다. |
| `copyrightText` **필수** | `string` | — | 저작권 문구입니다. 기본 문구가 없으므로 서비스에 맞는 문구를 직접 넘깁니다. |
| `institution` | `IdentifierContract` | — | 운영기관 정보입니다. 넘기면 푸터의 마지막 영역에 운영기관 식별자(`Identifier`)를 표시합니다. |

콘텐츠와 이벤트를 넘기는 문법은 [프레임워크마다 다릅니다](../compatibility/README.md#native-content-and-event-transport).

```ts
export interface LogoData {
    src: string;
    alt: string;
}

export interface LinkData {
    id?: string;
    label: string;
    href: string;
    target?: string;
    rel?: string;
}

export interface PrivacyPolicyLink extends Omit<LinkData, 'label'> {
    label?: string;
}

export interface IdentifierContract {
    institutionName: string;
    logo: {
        src: string;
        alt?: never;
    };
    relationshipText?: string;
    theme?: 'light' | 'dark';
}
```

## 스타일링 {#styling}

`@unofficial-krds/styles/footer.css`의 [선택자](../getting-started/styling.md#select-parts-and-states)에 쓰는 값입니다.

| `data-krds-part` | `data-krds-state` |
| --- | --- |
| `root` | — |
| `logo` | — |
| `contacts` | — |
| `utilities` | — |
| `policies` | — |
| `privacy-link` | — |
| `copyright` | — |
| `identifier` | — |

## 참고 {#references}

- [KRDS 공식 안내](https://www.krds.go.kr/html/site/component/component_02_04.html)
