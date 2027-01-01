# Principles

Each file in this directory states one principle this repository must keep. The `enforce-principles` skill (`.claude/skills/enforce-principles/`) reads them, finds what breaks them, and fixes it.

| Principle | Statement | Check |
| --- | --- | --- |
| [example-code-highlighting](example-code-highlighting.md) | Every code example a reader sees is syntax highlighted. | Script |
| [krds-docs-site-visit-and-search](krds-docs-site-visit-and-search.md) | The docs site meets the required KRDS visit and search guidelines. | Review |
| [krds-pattern-examples-required-guidelines](krds-pattern-examples-required-guidelines.md) | Pattern examples meet the required guidelines of their KRDS service pattern. | Review |
| [component-docs-official-structure](component-docs-official-structure.md) | Component pages follow the official KRDS section order. | Script |
| [krds-naming](krds-naming.md) | Names we coin follow the KRDS naming rules. | Script |
| [rules-are-types-before-prose](rules-are-types-before-prose.md) | A rule the user of a component must keep, when their code can decide it, does not compile when broken. | Review |
| [invalid-prop-combinations-are-type-errors](invalid-prop-combinations-are-type-errors.md) | A prop combination a component rejects, when the types can decide it, does not compile. | Script |
| [examples-same-result-in-every-framework](examples-same-result-in-every-framework.md) | An example gives the same result in every framework. | Script |
| [krds-definition-first](krds-definition-first.md) | What KRDS defines is used as KRDS defines it; what it does not define is marked as ours. | Script |

## Adding a principle

Create `principles/<id>.md` with the sections below, in this order, and add a row to the table above. The file name is the id you pass to the skill.

```markdown
# <One-line name>

## Principle
One sentence that is either true of the repository or not.

## Why
What goes wrong for whom when it is broken. This decides the edge cases.

## Source
Only for a principle taken from official KRDS guidance: the official page and its id in sources.json.

## Scope
The paths and surfaces it covers, and what it leaves out.

## How to judge
The check command if one exists, then what a reviewer must still look at by hand.

## Where to fix
The layer that owns the behavior. A violation is fixed there, not in each place it shows.
```

Write a principle so that two reviewers would agree on whether a given file breaks it. If a rule cannot be judged that way, narrow it until it can.

## Checks

A principle that can be decided by a program has a script at `principles/checks/<id>.mjs`. Run it from the repository root with the selected Node:

```sh
node tools/yarn.mjs node principles/checks/<id>.mjs
```

A check prints one violation per line as `path:line: what is wrong` and exits with 1 when it finds any, 0 when it finds none. It only reads. It never edits files, and it needs no network.

A check covers what a program can decide. The principle file says what is left for a reviewer.

## Principles from official KRDS guidance

A principle that restates official KRDS guidance has a `Source` section, and every official page it relies on has a record in [sources.json](sources.json) with its URL, the date it was read and the SHA-256 of the page as served. The pages themselves are not stored here. Write the principle in our own words and link to the page instead of copying its text. KRDS guidance is provided under KOGL Type 1; see [ATTRIBUTION.md](../ATTRIBUTION.md).

When KRDS marks guidance as 필수, 권장 or 우수, only 필수 is a violation. The other two are advice.

To see whether an official page changed since a principle was written, run this. It needs the network, so it is not part of any check:

```sh
node tools/yarn.mjs node principles/sources.mjs
```

A changed page does not break anything by itself. Read it again, update the principles listed in its `usedBy`, then record the new date and hash.
