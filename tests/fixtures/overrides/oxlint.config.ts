import { defineConfig } from "oxlint"

import config from "../../../dist/oxlint/base.mjs"
import { restrictImports } from "../../../dist/oxlint/rules/restricted-imports.mjs"
import vitePlus from "../../../dist/oxlint/rules/vite-plus.mjs"

export default defineConfig({
  extends: [config],
  rules: {
    "no-restricted-imports": restrictImports({
      paths: [
        { name: "pino", message: "Effect の Logger を使ってください。" },
        {
          name: "node:fs",
          importNames: ["readFileSync"],
          message: "node:fs/promises を使ってください。",
        },
      ],
      patterns: [
        { group: ["@chakra-ui/*"], message: "shadcn/ui を使ってください。" },
      ],
    }),
  },
  overrides: [vitePlus],
})
