import type { OxlintOverride } from "oxlint"

/**
 * Vite+ を使うプロジェクト向けのルール。利用者が `overrides` に追加する。
 *
 * Vite+ は Vite と Vitest を同梱しているため、`vite` / `vitest` を直接 import せず、
 * `vite-plus` / `vite-plus/test` から import して同梱のバージョンを使う。
 * Vite+ を使わないプロジェクトではプラグインを読み込めないので、共有設定には含めない。
 */
const vitePlus: OxlintOverride = {
  files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
  jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
  rules: {
    "vite-plus/prefer-vite-plus-imports": "error",
  },
}

export default vitePlus
