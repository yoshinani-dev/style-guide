---
"@yoshinani/style-guide": minor
---

feat: restrict libraries that Effect covers itself in the `-effect` configs

- The `-effect` oxlint configs now also warn about `valibot`, `pino`, `pino-pretty` and `@nakanoaas/tagged-error`, and no longer suggest valibot as an alternative.
- To opt out, override the rule: `restrictImports({ effect: true, allow: ["pino"] })` removes single entries, and `restrictImports()` removes all of the Effect additions.
- If you already add your own libraries with `restrictImports` in an Effect project, pass `effect: true` to keep these.
