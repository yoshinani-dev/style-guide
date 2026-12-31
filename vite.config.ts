import { defineConfig } from "vite-plus"

import fmt from "./src/oxfmt"
import library from "./src/oxlint/library"
import vitePlus from "./src/oxlint/rules/vite-plus"

// このリポジトリ自身も、配布する設定（src/）でフォーマット・lint する
export default defineConfig({
  fmt: {
    ...fmt,
    ignorePatterns: [
      ...(fmt.ignorePatterns ?? []),
      "pnpm-lock.yaml",
      "dist/**",
    ],
  },
  lint: {
    extends: [library],
    // テスト用の fixture は、わざと違反を含むため除外する
    ignorePatterns: ["dist/**", "tests/fixtures/**"],
    options: { typeAware: true, typeCheck: true },
    overrides: [vitePlus],
  },
  pack: {
    entry: ["src/**/*.ts"],
    // 利用者が `@yoshinani/style-guide/oxlint/next` のようにファイル単位で読み込むため、
    // バンドルせずにファイル構成を保ったまま出力する
    unbundle: true,
    format: ["esm"],
    dts: true,
    // 依存パッケージ（型定義を含む）は取り込まず、利用者側で解決させる
    deps: { neverBundle: true },
    // package.json の exports はビルド時に生成する（src/oxfmt/index.ts は ./oxfmt になる）
    exports: {
      customExports(exports) {
        // ビルドしない tsconfig の JSON も公開する
        return {
          ...exports,
          "./typescript": "./typescript/base.json",
          "./typescript/*": "./typescript/*.json",
        }
      },
    },
  },
  test: {
    include: ["tests/**/*.test.ts"],
  },
})
