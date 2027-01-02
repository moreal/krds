# Rules are types before they are prose

## Principle

A rule that the user of a component must keep, and that can be decided from the code they write, does not compile when it is broken.

## Why

A rule in prose works only for the person who reads it, remembers it and is not in a hurry. People and tools that write code against a component see its types every time. When the type accepts the mistake, it ships, and the reader of the page is the one who finds a button that does nothing or a control without a name.

## Scope

- Every public type of a component: the contracts in `packages/contracts/src` and the props each adapter declares in `packages/*`.
- Every sentence that tells the user what to do in `catalog/component-guides`, and every `throw` or silently ignored prop in `packages/*`.

[invalid-prop-combinations-are-type-errors](invalid-prop-combinations-are-type-errors.md) is the part of this principle about props that depend on each other, and it has a check. This principle also covers:

- A prop that does nothing. It is implemented or removed from the type.
- A control that cannot work as written: a button without a handler, a controlled value without its change callback, a link item without a destination.
- A value from a known set: a literal union, not `string`.
- A required text: `null` and `undefined` are rejected even when the type is a framework node.
- The length of a short list that is written in code, such as the actions of `FAB` or the items of `TabBar`: a tuple.
- An ID that refers to an item of a list written in code: a type parameter inferred from the list.
- A fixed order or place among our own components: one component that renders them in order.

These stay in prose, with a check at run time where one is possible:

- Meaning and context: whether a text is clear, whether another component fits better, whether a page needs the component at all.
- What the server sends. A list or an ID typed `T[]` or `string` must still be accepted, so a rule on its length, uniqueness or members is checked at run time.
- Number ranges, date formats and blank strings that are not literals.
- Elements outside the component: whether an ID exists in the document, what children contain and in which order.
- What a framework cannot express. Lit templates are not type checked, and Angular checks each input on its own.

## How to judge

For each rule in a component guide and each `throw` in an adapter, write the smallest code that breaks it and compile it.

1. It does not compile: the principle holds. A sentence that only repeats the type is deleted.
2. It compiles, and the list above leaves the rule to prose: the principle holds.
3. It compiles for any other reason: a violation.

Then pass each prop and look for where the adapter reads it. A prop that is never read is a violation.

A stricter type is right only if correct code still compiles, including values that come from a server. Show both: one use that fits and one that is rejected.

## Where to fix

Take the first of these that works:

1. Remove the invalid state: derive the value, merge two props that must agree, or let one component own the order.
2. Narrow the contract in `packages/contracts/src/full-catalog.ts` with a union, a literal or a tuple. When an adapter declares the props itself, narrow them there too.
3. Connect values with a type parameter, and wrap the referring prop in `NoInfer`, so that data typed `string` still fits.
4. Only when none of these can decide the rule, keep the sentence in the guide and the check at run time.

Add the rejected use next to a use that fits in the type tests, such as `packages/contracts/tests/exclusive-props.types.ts`, and delete the sentence the type replaces. Keep the check at run time for users without type checking.

Narrowing a public type can break code that compiles today, so add it to the version plan as a breaking change.
