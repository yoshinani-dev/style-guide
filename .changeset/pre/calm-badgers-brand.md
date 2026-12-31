---
"@yoshinani/style-guide": minor
---

feat: ask for a brand only on Schema classes without a `_tag`

- The `-effect` tsconfigs set `brandedSchemaClasses` to `["Class", "Error", "Opaque"]`, so `effecttsgo/schema-class-missing-brand` no longer reports `Schema.TaggedClass` and `Schema.TaggedError`. If you turned the rule off for tagged errors, you can turn it on again.
- The minimum version of `@effect/tsgo` is now 0.64.1, the first one with this option.
