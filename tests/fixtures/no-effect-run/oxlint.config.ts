import { defineConfig } from "oxlint"

import config from "../../../dist/oxlint/base.mjs"

export default defineConfig({
  extends: [config],
  overrides: [
    {
      files: ["**/*.ts"],
      excludeFiles: ["**/excluded.ts"],
      rules: {
        "yoshinani/no-effect-run": [
          "error",
          { runMessage: "実行の案内", runtimeMessage: "runtime の案内" },
        ],
      },
    },
  ],
})
