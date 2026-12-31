---
"@yoshinani/style-guide": minor
---

feat: add shared helpers for restricted imports and Vite+ projects

- `restrictImports` in `oxlint/rules/restricted-imports` returns the `no-restricted-imports` setting with your own `paths` / `patterns` added to the shared lists, so they no longer have to be spread by hand. `paths` also accept `importNames`.
- `oxlint/rules/vite-plus` is an optional override that reports direct imports of `vite` / `vitest` in Vite+ projects (`vite-plus/prefer-vite-plus-imports`).
