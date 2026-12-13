# The docs site keeps the required KRDS visit and search guidelines

## Principle

The documentation site meets every "필수" (required) item of the official KRDS visit and search service patterns that applies to it.

## Why

The site documents a KRDS implementation and is built from its components. A reader judges the library by the site, so the site has to be an example of the guidance, at least at the level KRDS calls the minimum.

## Source

Official checklists, recorded in `sources.json` as `service-visit` and `service-search`:

- [서비스 패턴 · 방문](https://www.krds.go.kr/html/site/service/service_01_01.html), section "사용성 가이드라인 체크리스트"
- [서비스 패턴 · 검색](https://www.krds.go.kr/html/site/service/service_02_01.html), section "사용성 가이드라인 체크리스트"

Only the items marked 필수 are binding. Items marked 권장 or 우수 are advice and are never reported as violations.

## Scope

The built site in `apps/docs` as a reader meets it in a browser: the home page, the shell around every page, and the search dialog and its results.

Not covered: the live previews embedded in component pages, which are covered by the component contracts, and the pattern examples, which have their own principle.

## How to judge

There is no script. Build the site, open it headless at 1920x1080 and at a phone width, and decide each row. A row is met, broken, or not applicable for the stated reason only.

Visit:

| Required item | What to look for on this site |
| --- | --- |
| Urgent or important information is noticed quickly | The notice that this is an unofficial project is visible without scrolling on every page. |
| Information is current and accurate | Versions, package names and install commands on the home and getting-started pages match the packages in this repository. |

Search:

| Required item | What to look for on this site |
| --- | --- |
| Integrated search can be started from every screen | The search control is in the shell of every page, including the 404 page. |
| A placeholder holds only a prompt, never the label or a hint the reader needs | The search field has a real label; clearing the placeholder loses no instruction. |
| The results view keeps the search field | The field stays visible with the results. |
| The number of results is shown | A count is shown and announced after each search. |
| Results relate to the search term | A search for a component name returns that component's page first. |
| No results is stated clearly, with an alternative | An empty search says so and offers a way on, such as the component list. |
| The matching text is highlighted in each result | The term is marked in the title or excerpt. |
| The reader can leave search for another page or another way of finding things quickly | The dialog closes with one action and returns focus; navigation stays reachable. |
| Basic sort and filter controls are provided | The results can be narrowed by section (분류) and ordered by relevance or title (정렬). |
| A scope filter offers "전체" | The section filter starts at 전체. |
| The chosen scope is stated above the results | The status line names the section when one is chosen. |
| Detailed search controls are not hidden, and the reader's conditions are kept | Both controls stay beside the field; the chosen section and order survive a new term and reopening the dialog. |
| A search by topic gives results by topic | Each result shows its section. |

Not applicable, because the site has only the integrated search: the label rule for searches other than the integrated one.

## Where to fix

- The shell, notice and search: `apps/docs/src/components` and `apps/docs/src/layouts`. Build them from `@unofficial-krds/solid` components. If a component cannot do what the guideline needs, fix the component in `packages/solid` and `packages/styles`.
- The search index: `buildSearchRecords` in `apps/docs/scripts/content.mjs`. Ranking, filtering and excerpts: `apps/docs/src/search.ts`, with tests in `apps/docs/tests/search.test.mjs`.
- Wrong facts on a page: the Markdown source under `docs/` or `apps/docs`.
