# Examples give the same result in every framework

## Principle

A docs example shows the same content, looks the same and reacts the same in every framework.

## Why

A reader picks a framework tab to see how the code changes, not to see a different component. When the result also changes, they cannot tell whether the framework, the example or the library made the difference, and a defect in one adapter looks like a choice.

## Scope

- The examples in `apps/fixture-*/src/docs-preview`, which the component pages show next to their code.
- What `packages/*` renders for those examples, on a desktop page and on a phone.

Compare the result, not the code. Each framework keeps its own idiom for state, events, slots and forms.

These differences are allowed:

- Where a modal dialog sits in the DOM. It covers the page either way, so an adapter may render it in place or at the end of the body.
- The shadow roots and host elements that Lit and Angular add, as long as they do not change what is shown or announced.
- A few stray pixels at rounded corners and icon edges.

## How to judge

Run the check. It reports an example that exists in only some frameworks, a different frame height or layout, and a stylesheet that only one framework loads:

```sh
node tools/yarn.mjs node principles/checks/examples-same-result-in-every-framework.mjs
```

Then compare the results. This opens every example in every framework in Chromium, performs the same scenario, and compares the accessibility tree and a screenshot with React after each step, at 1000 and 390 pixels. It needs the built docs site and also runs in CI as the `docs-preview-test` target of `krds-docs`:

```sh
node tools/yarn.mjs nx run krds-docs:docs-preview-test
```

Behavior that a screenshot does not show, such as where focus goes, is covered by `tools/docs-previews/acceptance-scenarios.mjs`. Each framework's `docs-preview-test` target runs those same scenarios on its own examples, embedded as on the docs page:

```sh
node tools/yarn.mjs nx run fixture-vue:docs-preview-test
```

Pass component ids to the comparison script to compare only those: `node tests/native-previews-parity.mjs modal header` in `apps/docs`. The screenshots stay in `apps/docs/test-results/native-previews-parity`.

A reviewer still has to look at two things:

- An interaction that no scenario performs. When an example gains one, add it to `acceptance-scenarios.mjs`, and to `apps/docs/tests/native-previews/scenarios.mjs` when it changes what is shown. Do not write a scenario for one framework only.
- Whether the example code passes the same props and texts. Equal results can hide a prop that only one framework sets.

## Where to fix

- The example sets different props, texts or state: change the example. React is the reference, so change it there first when the result itself should change.
- The same example gives a different result: change the adapter in `packages/<framework>`, or the shared rule in `packages/styles`. Do not hide the difference in the example.
- Layout around the component: change `tools/docs-previews/preview.css`, which every framework loads.
