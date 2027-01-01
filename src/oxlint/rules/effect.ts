import { recommended } from "@effect/tsgo/oxlint-presets"
import type { OxlintConfig, OxlintOverride } from "oxlint"

import { restrictImports } from "./restricted-imports"

/**
 * Effect-TS（v4）向けのルール。-effect の各設定で共有する。
 *
 * Effect 公式の oxlint 連携（@effect/tsgo）の recommended プリセットに、
 * Effect と機能が重なるライブラリの禁止を加える。
 * effecttsgo プラグインは oxlint 標準ではないため、利用者側で
 * `effect-tsgo patch --oxlint --tsrs --no-typescript` を実行するか、
 * `effect-tsgo oxlint` 経由で oxlint を実行する必要がある。
 */
const effect: {
  plugins: NonNullable<OxlintConfig["plugins"]>
  rules: NonNullable<OxlintConfig["rules"]>
  overrides: OxlintOverride[]
} = {
  plugins: recommended.plugins ?? [],
  rules: {
    ...recommended.rules,
    // Effect 自体にある機能のライブラリも禁止する
    "no-restricted-imports": restrictImports({ effect: true }),
  },
  overrides: [
    {
      // @effect/vitest の it などが unstable API として大量に警告されるため、テストファイルでは無効にする
      files: ["**/*.{test,spec}.{ts,tsx,mts,cts}"],
      rules: {
        "effecttsgo/unstable-api-usage": "off",
      },
    },
  ],
}

export default effect
