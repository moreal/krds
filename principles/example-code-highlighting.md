# Example code is syntax highlighted

## Principle

Every code example a reader sees is rendered with syntax highlighting for its language.

## Why

Readers copy these examples into their own projects. Highlighting lets them tell a prop from a string from a comment at a glance, and a block that renders plain next to highlighted ones looks broken.

## Scope

Covered:

- Every code block on the docs site (`apps/docs`), including component and pattern pages.
- Every source view the docs site renders for a live demo: excerpts, whole files, and the full file loaded when the reader opens "전체 파일 보기".
- Every fenced block in Markdown that people read on GitHub or npm: the root `README.md`, `CONTRIBUTING.md`, package and app READMEs, `docs/` guides, `specs/`, `examples/` and `.claude/skills/`.

Not covered:

- Inline code inside a sentence.
- Records that are not written for readers: `docs/execution/`, `docs/reviews/`, `LICENSES/`, `upstream/`, `artifacts/`, `tools/release-evidence/`, `apps/docs/compiler-checkpoints/`, `PLAN.md`, `LICENSE.md` and `THIRD-PARTY-NOTICES.md`.
- Storybook's own source panel, which Storybook highlights itself.

## How to judge

Run the check:

```sh
node tools/yarn.mjs node principles/checks/example-code-highlighting.mjs
```

It reports three kinds of violation:

1. A docs site code block with no highlight tokens, because its fence has no language or names one that `apps/docs/scripts/highlight.mjs` does not load.
2. A `<CodeBlock>` in `apps/docs/src/components` rendered without `lines`, which shows its code plain.
3. A fence with no language in reader-facing Markdown.

A reviewer still has to look at two things the check cannot decide:

- A fence marked `text` must hold something that is not code, such as command output or a directory tree. Code marked `text` to get past the check is a violation.
- The language must be the right one. A Vue single-file component marked `html` passes the check and is still wrong.

After a fix to the docs site, build it and open a page that has the block to confirm the colors appear in a browser, in both light and dark schemes.

## Where to fix

- A language the docs site does not load: add it to `apps/docs/scripts/highlight.mjs`. Do not rename the fence to a different language that happens to be loaded.
- Code that renders without tokens: fix the path that produces the data, so tokens are made at build time and reach `CodeBlock` through its `lines` prop. `apps/docs/scripts/content.mjs` does this for Markdown code blocks and `apps/docs/scripts/demo-files.mjs` for demo sources. A file the page fetches only when the reader opens it gets a token file published beside it at build time, as the demo full-file view does. Do not add a second highlighter beside `apps/docs/scripts/highlight.mjs`, and do not import it from a component: that ships the highlighter and its dependencies to the browser, which changes the site's bundled third-party inventory in `compliance/distribution-provenance.json`. Ask before doing that.
- Token colors: they come from KRDS color tokens through the `--docs-code-*` variables in the docs stylesheet. Do not put color values in a component.
- A fence with no language: name the language in the Markdown file that owns the block.
