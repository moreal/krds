# Pattern examples keep the required KRDS service pattern guidelines

## Principle

Each service pattern example meets every "필수" (required) item of the official KRDS service pattern it demonstrates.

## Why

People copy the examples as a starting point for a real government service. An example that breaks a required guideline spreads the defect to every service built from it.

## Source

Official checklists, recorded in `sources.json`:

- [방문](https://www.krds.go.kr/html/site/service/service_01_01.html) (`service-visit`)
- [검색](https://www.krds.go.kr/html/site/service/service_02_01.html) (`service-search`)
- [로그인](https://www.krds.go.kr/html/site/service/service_03_01.html) (`service-login`), for an example that has a login
- [신청](https://www.krds.go.kr/html/site/service/service_04_01.html) (`service-application`)
- [정책 정보 확인](https://www.krds.go.kr/html/site/service/service_05_01.html) (`service-policy`)

Each page has a section "사용성 가이드라인 체크리스트" whose items are marked 필수, 권장 or 우수. Only 필수 items are binding.

## Scope

The four examples in `examples/pattern-specs/` and their implementations at `/examples/<id>` in every `apps/fixture-<framework>`:

| Example | Official pattern | Stages of the checklist that apply |
| --- | --- | --- |
| `search-results` | 검색 | 검색어 입력, 검색 결과 확인, 상세 검색, 검색 결과 이용, 재검색 |
| `form-errors` | 신청 | 신청서 작성 |
| `consent-confirmation` | 신청 | 유의 사항/자격 확인, 확인/확정, 완료 |
| `service-layout` | 방문, 검색 | 방문 전체, 검색 기능 찾기 |

The example service has no accounts, so the 로그인 pattern does not apply to it: a login link would have no login screen to lead to.

An example covers a slice of a service. A required item about a stage the example does not show, such as the application history for `form-errors`, does not apply to it. No example covers 로그인 or 정책 정보 확인 yet.

## How to judge

There is no script. For each example:

1. Open the official checklist and list the 필수 items of the stages in the table above.
2. Read the example's contract in `examples/pattern-specs/<id>.md`.
3. Drive the example in a built fixture with the `verify-krds-fixtures` skill and decide each item: met, broken, or not applicable because the example does not show that stage.

Judge against the official text. Seven frameworks agreeing with each other proves nothing. If one framework breaks an item the others meet, that is a component or fixture defect in that framework.

## Where to fix

- Behavior every framework shares: the pattern logic and scenarios in `packages/contracts` and `packages/test-contracts/src/patterns`, then each fixture's example.
- A component that cannot meet the guideline: the component in `packages/<framework>` and `packages/styles`, not a workaround in the example.
- A guideline the contract contradicts: `examples/pattern-specs/<id>.md` first, then the implementations.
