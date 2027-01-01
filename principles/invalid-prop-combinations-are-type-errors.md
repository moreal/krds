# Invalid prop combinations are type errors

## Principle

A combination of props that a component rejects or ignores, and that can be decided from the types alone, does not compile.

## Why

A sentence in the documentation is read by few people, and an error at run time is seen only on the path that triggers it. A type is seen while the code is being written, in every framework, by people and by tools.

## Scope

- The contracts in `packages/contracts/src`, and every public props type in `packages/react`, `solid`, `qwik`, `vue` and `svelte`.
- Nested public types such as a date range, a media source or a tag item, in every adapter including `lit` and `angular`.
- `catalog/component-guides`, and the examples in `packages/*/examples` and `apps/fixture-*/src`.

These combinations are covered:

- Two props that exclude each other: `open` and `defaultOpen`, `content` and `href` of a transcript.
- A prop that only has meaning for one value of another: `loadMore` for `variant="load-more"`, `maxFiles` for `multiple`.
- A prop that another one requires: `requestConfirmation` for `dirty`, an accessible name for a tab list.
- A value whose shape follows another prop: a date range for `mode="range"`.

These stay as checks at run time, because the types cannot decide them:

- The length of a list, uniqueness, and whether an ID exists in a list, when the list comes from data. For a list written in code, see [rules-are-types-before-prose](rules-are-types-before-prose.md).
- Number ranges, date formats and bounds, and blank strings.
- What children and slots contain, and names given through `attrs` or slots in Vue.
- A prop that must not change after mount.
- State that the host holds separately and changes while the component is mounted, such as `canGoBack` and `fallbackHref` of `BackButton`.
- Combinations of whole props in `lit` and `angular`, where each prop is a class field of its own.

The JSON states in `catalog/full-catalog-stories.json` and `catalog/full-catalog-scenarios.json`, and what is generated from them, are not covered: one state holds props and host settings together.

## How to judge

Run the check:

```sh
node tools/yarn.mjs node principles/checks/invalid-prop-combinations-are-type-errors.mjs
```

It compiles `packages/contracts/tests/exclusive-props.types.ts`, which fails when a contract accepts a combination listed there or accepts any `defaultX` together with `x`. It also reports a sentence in a component guide that forbids a combination or announces an error, unless the check lists it as one that only run time can decide.

A reviewer still has to look at three things:

- A new or changed `throw` in a component. When it depends only on which props were passed or on literal values, the type must reject the same input.
- An adapter that declares a props type of its own instead of using the contract. It must keep the variants.
- `as any`, `as never` or `@ts-expect-error` around props. Only tests of the run-time check and harnesses that pass data straight through may use them.

## Where to fix

Split the contract in `packages/contracts/src/full-catalog.ts` into union variants. `never` bars a property from a variant, and `undefined` stays allowed so that a wrapper can forward an optional prop. When an adapter declares the props type itself, change it there too. Add the rejected combination to `packages/contracts/tests/exclusive-props.types.ts` next to one that fits, then delete the sentence the type replaces from the guide. Keep the check at run time: JavaScript users and Vue templates without type checking still rely on it.

Narrowing a public type can break code that compiles today, so add it to the version plan as a breaking change.
