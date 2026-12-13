# Principles

Each file in this directory states one principle this repository must keep. The `enforce-principles` skill (`.claude/skills/enforce-principles/`) reads them, finds what breaks them, and fixes it.

| Principle | Statement | Check |
| --- | --- | --- |
| [example-code-highlighting](example-code-highlighting.md) | Every code example a reader sees is syntax highlighted. | Script |

## Adding a principle

Create `principles/<id>.md` with the five sections below, in this order, and add a row to the table above. The file name is the id you pass to the skill.

```markdown
# <One-line name>

## Principle
One sentence that is either true of the repository or not.

## Why
What goes wrong for whom when it is broken. This decides the edge cases.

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
