---
"@yoshinani/style-guide": minor
---

feat: run type-aware rules on tsrs

- The type-aware rules now run on `tsrs`, the backend bundled with Vite+, instead of `oxlint-tsgolint`. `oxlint-tsgolint` is no longer supported or a peer dependency: remove it from your project, and with standalone oxlint install `tsrs` instead. Vite+ projects should not install `tsrs` directly.
- The minimum versions now follow the ones bundled with Vite+ 1.12.0 (oxlint 1.99.0, oxfmt 0.84.0, tsrs 7.1.0). The minimum version of `@effect/tsgo` is 0.81.1.
- Effect configs: add `--tsrs` to the patch command (`effect-tsgo patch --oxlint --tsrs --no-typescript`). Without it, lint stops with `unknown rule: effecttsgo/...`. Keep `@effect/tsgo` in step with the oxlint and tsrs versions it supports.
