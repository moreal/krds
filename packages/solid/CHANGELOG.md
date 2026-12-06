## Unreleased

### ⚠️  Breaking Changes

- Target solid-js 2: the peer dependencies are now `solid-js@^2.0.4` and `@solidjs/web@^2.0.4` instead of `solid-js@^1.9.18`. Apps on solid-js 1 must upgrade before they update this package. The separate `@unofficial-krds/solid-next` preview package is retired; this package is the only SolidJS adapter.

## 0.1.0 (2026-10-30)

### 🚀 Features

- Prepare the first 0.1.0 candidate for the twelve independent stable/shared packages: native React, Solid 1, Svelte, Vue, Lit, Qwik and Angular plus contracts, tokens, styles, assets and fonts. Preserve separate KRDS/font provenance and independent-code licensing. This plan records initial version intent only; full native/browser, artifact/consumer and manual acceptance gates remain mandatory, and publication is not authorized. ([fa1a13f](https://github.com/moreal/krds/commit/fa1a13f))

### 🧱 Updated Dependencies

- Updated krds-contracts to 0.1.0
- Updated krds-tokens to 0.1.0
- Updated krds-styles to 0.1.0

### ❤️ Thank You

- Lee Dogeon @moreal