# Component pages follow the official KRDS page structure

## Principle

Every component page presents its sections in the order the official KRDS component pages use: when to use it, usability notes, accessibility, interaction, code, tokens, references.

## Why

Readers arrive from the official guide and move between the two. When both put the same kind of information in the same place, a reader finds the answer without learning a second layout.

## Source

The official component pages already recorded in `upstream/krds/manifest.json` (`components[].canonicalUrl`). Each has three tabs:

| Official tab | Official sections | Section on our page | Anchor |
| --- | --- | --- | --- |
| 개요 | 용례 | 사용법 | `usage` |
| 개요 | 사용하기 적합하지 않은 경우 | 쓰지 않는 경우, inside 사용법 | `when-not-to-use` |
| 개요 | 사용성 가이드라인 | 알아 둘 점 | `notes` |
| 접근성 | 접근성 가이드라인 | 접근성 | `accessibility` |
| 접근성 | 상호작용 가이드라인 | 키보드 조작 | `keyboard` |
| 코드 | 예시, 마크업 가이드 | 속성 | `props` |
| 코드 | 컴포넌트 토큰 | 스타일링 | `styling` |
| | | 참고 | `references` |

Our pages are a guide to using the library, so they do not repeat the official text. They keep its order and link to it. A page says only what a library user has to know or do: what a component handles by itself is left out, and a section with nothing to say is not shown.

## Scope

Every `docs/components/<id>.md` except `README.md`, and the site copies under `apps/docs/components/`. Both are written by `apps/docs/scripts/generate.mjs` from `catalog/component-guides/<id>.json`.

## How to judge

Run the check:

```sh
node tools/yarn.mjs node principles/checks/component-docs-official-structure.mjs
```

It reports a page whose level-two sections are out of the order above, a page missing `usage`, `props` or `references`, a level-two section with an anchor that is not in the table, and a page without `when-not-to-use` whose saved official page has "사용하기 적합하지 않은 경우".

A reviewer still has to decide:

- What `when-not-to-use` says agrees with the official section and is written in our own words.
- `accessibility` lists what the library user has to do. A page without it is right only when the component handles all of it.
- A component the reader operates has a `keyboard` section. One that only displays content does not need it.
- `references` links to the component's official page.

## Where to fix

The section order is set once, where `apps/docs/scripts/generate.mjs` assembles a page. The content of a section comes from `catalog/component-guides/<id>.json`. The `avoid` list there becomes `when-not-to-use`. Do not edit the Markdown files: the next build overwrites them. Anchors are stable identifiers that links depend on, so a section moves with its `{#anchor}` and an anchor is never renamed to pass the check.
