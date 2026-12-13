---
name: enforce-principles
description: Review the repository against the principles in principles/ and fix what breaks them, one round per run. Use when the user asks to check or enforce the principles, names a principle to apply, adds a new principle, or asks for a recurring cleanup pass. Pass a principle id to run only that one.
---

# Enforce the repository principles

`principles/` holds one file per principle. Each file says what must be true, why, where it applies, how to judge it and which layer owns the fix. This skill runs one round: find every violation, fix it in the owning layer, prove it is gone, report. Run every command from the repository root.

Arguments: no argument runs every principle in `principles/README.md`. One or more ids (file names without `.md`) run only those.

## Round

### 1. Find

For each principle, read its file in full, then:

1. If `principles/checks/<id>.mjs` exists, run `node tools/yarn.mjs node principles/checks/<id>.mjs` and keep its output.
2. Do the review the "How to judge" section leaves for a reviewer. Stay inside "Scope".

With more than two principles, give each one to its own read-only subagent in a single message so they run in parallel. Hand it the principle file path and ask for a list of violations as `path:line: what is wrong`, each with the evidence that makes it a violation. Finding never edits files.

A principle with a `Source` section restates official KRDS guidance. Judge against the official page it links, not against memory of it, and treat only 필수 items as violations.

Drop anything you cannot show to be a violation with a file and a reason. A principle is not a license for unrelated cleanup.

### 2. Fix

Fix one principle at a time, never two in parallel, because fixes can touch the same files.

- Fix where "Where to fix" says. Twenty pages with the same defect mean one fix in the layer that produces them, not twenty edits.
- Do not make a violation disappear from the check without making it true for the reader. Renaming a fence to a loaded language, adding a path to an exclusion list, or loosening the check is not a fix.
- If a fix needs a new dependency, a public API change, or a change to `Scope`, stop and ask the user. Do the remaining principles first.
- Follow `AGENTS.md`. It outranks any principle.

### 3. Prove

1. Run the check again. It must exit 0.
2. Run the tests of every workspace you changed, for example `node tools/yarn.mjs nx run krds-docs:test` and `krds-docs:typecheck` after a docs change.
3. For a change a reader can see, look at it in a headless browser at 1920x1080. For component changes use the `verify-krds-fixtures` skill.

If a fix breaks something else, repair it in the same round or undo the fix and report it as open.

### 4. Report

End with one table, one row per principle: violations found, fixed, and left open with the reason. List the files changed. Say plainly which checks and tests ran and what they returned.

Do not commit. Leave the changes in the working tree for the user to review.

## When the principle is the problem

Report these instead of guessing:

- Two principles demand opposite things for the same file.
- A principle cannot be judged: two careful readers would disagree whether a file breaks it.
- The check reports something the principle's own "Why" does not care about. Propose the wording or scope change and let the user decide.

## Adding a principle

Follow `principles/README.md`: write `principles/<id>.md` with its sections and add the table row. Write a check script when a program can decide the rule. Then run this skill for that id, so the new principle starts with a clean round.

## Running it repeatedly

One run is one round. To keep going until nothing is left, the user can run `/loop /enforce-principles`. Stop the loop when a round finds no violations, or when every violation left is waiting for the user's decision.
