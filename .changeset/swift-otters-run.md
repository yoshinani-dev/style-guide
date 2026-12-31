---
"@yoshinani/style-guide": minor
---

feat: add an opt-in rule for where Effects run, and allow `process.env` in config files

- `yoshinani/no-effect-run` reports `Effect.run*` and `ManagedRuntime.make`, including aliased and subpath imports. No shared config turns it on: enable it in `overrides` for the files where running an Effect is not allowed. `runMessage` / `runtimeMessage` replace the messages.
- `node/no-process-env` is off in `*.config.*` files. Disable comments for it there can be removed.
