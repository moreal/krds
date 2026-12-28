# What KRDS defines comes first

## Principle

Where KRDS defines a token name, a default text or a behavior, this repository uses it as KRDS defines it, in every framework; where KRDS defines nothing, what we add is marked as ours.

## Why

People choose these components because the result is KRDS. A token we invent under the `--krds-*` name, a button text we reword or a behavior we prefer looks official to them, and to the public who meets the same control on another government site it is simply different. The code interface (component names, props, types) is ours to design. The design system is not.

## Source

- The component pages stored in `upstream/krds/raw/components/`.
- The HTML component kit, version 1.1.0: its tokens and styles in `upstream/krds/raw/kit/`, and the kit's component HTML recorded in `sources.json` with ids starting with `kit-`.

When the two disagree, a rule the page marks 필수 wins, then the page's explicit wording, then the text in the kit's HTML.

## Scope

- `--krds-*` custom properties in `packages/*/src`, `packages/*/examples` and `apps/*/src`.
- Default texts, accessible names included, that a component shows when the host gives none.
- Behavior the component pages describe: keyboard, focus, opening and closing, what is announced.

Not covered: sample content the host passes in, prop names and types, and class or data attribute names.

## How to judge

Run the check:

```sh
node tools/yarn.mjs node principles/checks/krds-definition-first.mjs
```

It reports a `--krds-*` name that is not in the official kit, a text in [krds-default-texts.json](krds-default-texts.json) that an adapter does not have, and a text recorded as official from a component page that the page does not contain.

A reviewer still has to:

- Compare a new or changed default text with the page and the kit, and record it in `krds-default-texts.json`: under `official` with its source, or under `ours` when KRDS defines none.
- Compare behavior with the component page. When KRDS defines none, say so in the component's file in `specs/components/`.

## Where to fix

Tokens in `packages/styles/src` and the adapter that uses them. A property KRDS has no name for is declared as `--unofficial-krds-*`, never `--krds-*`. Texts and behavior in all seven adapters in the same change.
