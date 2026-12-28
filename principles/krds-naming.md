# Names we coin follow the KRDS naming rules

## Principle

Every CSS custom property and component part name this repository defines is lower case, separates words with hyphens, and spells words out instead of abbreviating them.

## Why

Users write these names in their own stylesheets. KRDS names are predictable because they follow one set of rules; a name of ours that breaks them (`bg` where KRDS says `background`) has to be looked up every time and cannot be guessed from the official ones.

## Source

[KRDS 소개 · 네이밍 원칙](https://www.krds.go.kr/html/site/utility/utility_03.html), recorded in `sources.json` as `naming`. The rules used here:

- Lower case only, hyphen between words. A double hyphen joins a component name to its token, as in `--krds-accordion--color-icon`.
- No abbreviations: `background` not `bg`, `xsmall` not `xs`.
- Name the role, not the look: `primary`, `danger`, not a color or shape.
- Sizes come from one scale: `xxsmall`, `xsmall`, `small`, `medium`, `large`, `xlarge`, `xxlarge`.
- Order: namespace, theme, category, component, type, modifier.

## Scope

- CSS custom properties we coin in `packages/styles/src` and `apps/docs/src`: `--unofficial-krds-*` and `--docs-*`. The `--krds-*` namespace belongs to KRDS; see [krds-definition-first](krds-definition-first.md).
- Component and part names in `packages/styles/src/parts.json`.

Not covered: official KRDS names, which are taken as they are even where they abbreviate (`--krds-step--padding-txt-top`), and names inside `upstream/`.

## How to judge

Run the check:

```sh
node tools/yarn.mjs node principles/checks/krds-naming.mjs
```

It reports a name that is not lower-case hyphenated, and a name with a word from its abbreviation list.

A reviewer still has to decide whether a name describes a role or a look, and whether its words are in the official order. The abbreviation list in the check is not complete: add an abbreviation to it when you find one in a name.

## Where to fix

Rename at the declaration and every use in the same change. An `--unofficial-krds-*` property in `packages/styles` is public API: renaming it is a breaking change for users, so ask before doing it. A `--docs-*` property is private to the docs site and can be renamed freely.
