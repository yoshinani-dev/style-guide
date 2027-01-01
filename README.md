# YOSHINANI スタイルガイド

[![npm version](https://badge.fury.io/js/@yoshinani%2Fstyle-guide.svg)](https://badge.fury.io/js/@yoshinani%2Fstyle-guide)

## はじめに

このリポジトリは、株式会社YOSHINANI のスタイルガイドのホームであり、人気のあるリンティングやスタイリングツール用の設定を含んでいます。

以下の設定が利用可能で、組み合わせて使うことを想定しています。

- [Vite+ で使う場合](#vite-で使う場合)
- [oxfmt](#oxfmt)
- [oxlint](#oxlint)
- [TypeScript](#typescript)
- [commitlint](#commitlint)
- [CSpell](#CSpell)

> [!NOTE]
> v2 では Biome / ESLint から oxfmt / oxlint に移行しました。v1 から移行する場合は [移行ガイド](./MIGRATION.md) を参照してください。v2 は現在ベータ版として公開しています（`pnpm add -D @yoshinani/style-guide@beta`）。

## コントリビュートについて

プルリクエストを作成する前に、[コントリビュートガイド](./CONTRIBUTING.md)をお読みください。

## インストール

すべての設定は1つのパッケージ `@yoshinani/style-guide` に含まれています。インストール方法は以下の通りです。

```sh
# npm を使う場合
npm i --save-dev @yoshinani/style-guide

# pnpm を使う場合
pnpm i --save-dev @yoshinani/style-guide

# Yarn を使う場合
yarn add --dev @yoshinani/style-guide
```

Node.js 22.18 以上が必要です。oxfmt と oxlint の設定ファイル（`oxfmt.config.ts` / `oxlint.config.ts`）を、Node.js の型の除去機能で読み込むためです。

oxfmt / oxlint の設定は、次の 2 通りの使い方ができます。

- **[Vite+](https://viteplus.dev/) を使う**：`vite.config.ts` の `fmt` / `lint` ブロックで共有設定を読み込みます。oxfmt・oxlint・tsrs（型情報を使うルールの実行に使います）は Vite+ に同梱されているため、個別のインストールは不要です。
- **oxfmt / oxlint を単体で使う**：`oxfmt.config.ts` / `oxlint.config.ts` で共有設定を読み込みます（[oxfmt](#oxfmt)、[oxlint](#oxlint) の節を参照）。

## Vite+ で使う場合

```sh
pnpm add -D vite-plus @yoshinani/style-guide
```

`vite.config.ts` の `fmt` ブロックに oxfmt の共有設定を展開し、`lint` ブロックで oxlint の共有設定を `extends` します。

```ts
import { defineConfig } from "vite-plus"
import fmt from "@yoshinani/style-guide/oxfmt"
import next from "@yoshinani/style-guide/oxlint/next"

export default defineConfig({
  fmt: {
    ...fmt,
    // 除外したいファイルを追加する場合は、共有設定の ignorePatterns を残したうえで追加します
    ignorePatterns: [...(fmt.ignorePatterns ?? []), "pnpm-lock.yaml"],
  },
  lint: {
    extends: [next],
    options: { typeAware: true, typeCheck: true },
  },
})
```

- `vp check` で、フォーマット・lint・型チェックをまとめて実行できます（`typeCheck: true` のとき）。
- 利用できる oxlint の設定は [oxlint](#oxlint) の節と同じです。Effect あり版を使う場合は [Effect-TS](#effect-ts) の節も参照してください。
- Vite+ 1.12.0 以上に対応しています。Vite+ が同梱する oxlint / oxfmt / tsrs のバージョンで動作を確認しています。
- `vite` / `vitest` を直接 import せず、Vite+ に同梱されたものを使うようにするには、`oxlint/rules/vite-plus` を `overrides` に追加します。

  ```ts
  import vitePlus from "@yoshinani/style-guide/oxlint/rules/vite-plus"

  // lint ブロックの中
  overrides: [vitePlus],
  ```

- Vite+ 一式（`vite-plus`、catalog の別名で指定した `vite`、`vitest`、Effect を使う場合は `@effect/tsgo`）は、まとめて更新してください。
  - `vite-plus` は oxlint や tsrs を固定の版で同梱し、`@effect/tsgo` は対応する oxlint / tsrs の版が決まっています。片方だけを上げると、Effect のルールが動かなくなることがあります。対応する版は `@effect/tsgo` の README の表で確かめてください。
  - `vite: npm:@voidzero-dev/vite-plus-core@...` のように別名で指定した `vite` は、Dependabot が更新せず、古い版のまま残ることがあります。この 4 つを Dependabot の `ignore` に入れ、手動で揃えて上げるのが確実です。

- `tsrs` は Vite+ に同梱されているので、プロジェクトに直接入れないでください。別の版が混ざると、`@effect/tsgo` がエラーで止まることがあります。
- Vite+ は `oxlint.config.ts` / `oxfmt.config.ts` との併用を推奨していません。Vite+ を使う場合は `vite.config.ts` にまとめてください。

## oxfmt

フォーマッターには [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) を使います。ここでは oxfmt を単体で使う方法を説明します（Vite+ を使う場合は [Vite+ で使う場合](#vite-で使う場合) を参照してください）。

まず、プロジェクトルートにoxfmtをインストールします。

```sh
pnpm add -w -D oxfmt
```

共有のoxfmt設定を利用するには、`oxfmt.config.ts` を作成して、以下のように共有設定を展開します。oxfmtには `extends` がないため、展開して使います。

```ts
import { defineConfig } from "oxfmt"
import base from "@yoshinani/style-guide/oxfmt"

export default defineConfig({
  ...base,
  // 除外したいファイルを追加する場合は、共有設定の ignorePatterns を残したうえで追加します
  ignorePatterns: [...(base.ignorePatterns ?? []), "pnpm-lock.yaml"],
})
```

- 設定ファイルは `oxfmt.config.ts` という名前にしてください。`oxfmt.config.mjs` は自動では読み込まれません。
- Markdown はフォーマットの対象外です（共有設定の `ignorePatterns` で除外しています）。
- `.gitignore` に書かれたファイルは自動で除外されます。
- Tailwind CSS のクラスは自動で並び替えられます。独自のテーマを使っている場合は、`sortTailwindcss.stylesheet` にスタイルシートのパスを指定してください。

```ts
export default defineConfig({
  ...base,
  sortTailwindcss: {
    ...base.sortTailwindcss,
    stylesheet: "./app/globals.css",
  },
})
```

`package.json` には以下のスクリプトを追加します。

```json
"scripts": {
  "format": "oxfmt .",
  "format:check": "oxfmt --check ."
}
```

VSCodeでフォーマッターとしてoxfmtを利用する場合は、まず[Oxcの拡張機能](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode)をインストールしてください。

次に、`.vscode/settings.json` に以下の設定を追加します。importの並び替えもフォーマットの一部として行われるため、`editor.codeActionsOnSave` の設定は不要です。

```jsonc
{
  "editor.defaultFormatter": "oxc.oxc-vscode",
  "editor.formatOnSave": true
}
```

プロジェクトの推奨拡張機能として設定するために、`.vscode/extensions.json`を作成し、以下の内容を追加することをお勧めします。

```jsonc
{
  "recommendations": [
    "oxc.oxc-vscode"
  ]
}
```

## oxlint

リンターには [oxlint](https://oxc.rs/docs/guide/usage/linter.html) を使います。型情報を使うルールのために [tsrs](https://github.com/oxc-project/tsrs)（TypeScript の型チェッカーの Rust 版）も必要です。ここでは oxlint を単体で使う方法を説明します（Vite+ を使う場合は [Vite+ で使う場合](#vite-で使う場合) を参照してください）。

```sh
pnpm add -w -D oxlint tsrs
```

利用できる設定は以下の通りです。

| 用途                             | 設定                                         |
| -------------------------------- | -------------------------------------------- |
| 汎用 TypeScript                  | `@yoshinani/style-guide/oxlint/base`          |
| Node（サーバー・CLI・ライブラリ） | `@yoshinani/style-guide/oxlint/library`       |
| React ライブラリ                 | `@yoshinani/style-guide/oxlint/react-library` |
| Next.js アプリ                   | `@yoshinani/style-guide/oxlint/next`          |

プロジェクトルートに `oxlint.config.ts` を作成し、`extends` で共有設定を読み込みます。

```ts
import { defineConfig } from "oxlint"
import library from "@yoshinani/style-guide/oxlint/library"

export default defineConfig({
  extends: [library],
  options: { typeAware: true },
})
```

- 共有設定にも `options.typeAware: true` を入れていますが、oxlint のドキュメント上はルート設定でのみ有効とされているため、ルート設定にも書いてください。
- 型情報を使うルールは、依存パッケージをインストールし、`tsconfig.json` が解決できる状態で動きます。
- `tsrs` は oxlint を実行するディレクトリの `node_modules` から探されます。モノレポではルートにインストールしてください。
- oxlint 1.99.0 以上、tsrs 7.1.0 以上に対応しています。`oxlint-tsgolint` には対応していません。入っている場合は削除してください。

Next.js アプリでは `oxlint/next` を使います。React のルールに加えて、oxlint の `nextjs` プラグインのルールをすべて有効にしています。App Router の特殊ファイル（`page` / `layout` など）は default export が必須で、画像生成ファイル（`opengraph-image` など）では `<img>` を使えます。

```ts
import { defineConfig } from "oxlint"
import next from "@yoshinani/style-guide/oxlint/next"

export default defineConfig({
  extends: [next],
  options: { typeAware: true },
})
```

`package.json` には以下のスクリプトを追加します。

```json
"scripts": {
  "lint": "oxlint",
  "lint:fix": "oxlint --fix"
}
```

### ルールの無効化

ルールを無効化するときは、`--` の後ろに理由を書いてください。理由のない無効化コメントはエラーになります（`eslint-disable` と `oxlint-disable` のどちらも対象です）。

```ts
// eslint-disable-next-line no-console -- CLI の出力のため
console.log(result)
```

### 禁止ライブラリを追加する

oxlint のルールオプションはマージされず置き換わります。`no-restricted-imports` に禁止ライブラリを追加するときは、共有の一覧も含めて返す `restrictImports` を使ってください。`overrides` の中でも同じように使えます。

```ts
import { defineConfig } from "oxlint"
import library from "@yoshinani/style-guide/oxlint/library"
import { restrictImports } from "@yoshinani/style-guide/oxlint/rules/restricted-imports"

export default defineConfig({
  extends: [library],
  rules: {
    "no-restricted-imports": restrictImports({
      paths: [
        { name: "pino", message: "Effect の Logger を使ってください。" },
      ],
      patterns: [
        { group: ["@chakra-ui/*"], message: "shadcn/ui を使ってください。" },
      ],
    }),
  },
})
```

共有の一覧から一部を外すときは、`allow` に指定します。

```ts
"no-restricted-imports": restrictImports({ allow: ["axios", "@mui/*"] }),
```

### Effect-TS

[Effect](https://effect.website/)（v4）を使うプロジェクトでは、各設定の Effect あり版を使います。Effect 公式の oxlint 連携（`@effect/tsgo`）の recommended プリセットが追加されます。Effect v3 は対象外です。

| Effect なし                   | Effect あり                          |
| ----------------------------- | ------------------------------------ |
| `oxlint/base`                 | `oxlint/base-effect`                 |
| `oxlint/library`              | `oxlint/library-effect`              |
| `oxlint/react-library`        | `oxlint/react-library-effect`        |
| `oxlint/next`                 | `oxlint/next-effect`                 |

```sh
pnpm add -w -D @effect/tsgo
```

```ts
import { defineConfig } from "oxlint"
import nextEffect from "@yoshinani/style-guide/oxlint/next-effect"

export default defineConfig({
  extends: [nextEffect],
  options: { typeAware: true },
})
```

Effect のルール（`effecttsgo` プラグイン）は oxlint 標準ではなく、Effect 版の oxlint でしか動きません。次のどちらかで実行してください。通常の oxlint のまま実行すると `Unknown plugin: 'effecttsgo'` で設定の読み込みに失敗します。

- `prepare` スクリプトで oxlint にパッチを当てる（エディターの拡張機能も Effect 版で動きます）。Vite+ を使っている場合は、Vite+ が同梱する oxlint にパッチが当たり、`vp check` / `vp lint` でも Effect のルールが動きます

  ```json
  "scripts": {
    "prepare": "effect-tsgo patch --oxlint --tsrs --no-typescript"
  }
  ```

  `--tsrs` を付けないと、tsrs が Effect のルールを認識できず、`unknown rule: effecttsgo/...` で lint が止まります。

- `node_modules` を書き換えずに、ラッパー経由で実行する（Vite+ を使っている場合は `effect-tsgo vp check` / `effect-tsgo vp lint`）

  ```json
  "scripts": {
    "lint": "effect-tsgo oxlint --type-aware"
  }
  ```

#### Effect の実行場所を限定する

`yoshinani/no-effect-run` は、`Effect.runPromise` などの実行と `ManagedRuntime.make` を禁止します。実行してよい場所はプロジェクトごとに違うため、共有設定では有効にしていません。`overrides` で、許可する場所を除いて有効にしてください。

```ts
overrides: [
  {
    files: ["**/*.{ts,tsx}"],
    excludeFiles: ["**/*.{test,spec}.{ts,tsx}", "src/runtime.ts"],
    rules: {
      "yoshinani/no-effect-run": [
        "error",
        // 省略できます。案内をプロジェクトに合わせるときに指定します
        {
          runMessage: "Effect の実行は src/runtime.ts の runtime で行ってください。",
          runtimeMessage: "ManagedRuntime は src/runtime.ts で作ってください。",
        },
      ],
    },
  },
],
```

`import { Effect as E }` のような別名や、`effect/Effect` からの import も検出します。作った runtime の `runtime.runPromise(...)` は対象にしません。

注意点：

- `@effect/tsgo` が対応している oxlint / tsrs のバージョンは決まっています（`@effect/tsgo` 0.81.1 では oxlint 1.98.0〜1.100.0、tsrs 7.1.0-rc.5 と 7.1.0）。対応していない版が入っていると、エラーで止まります。
  - Vite+ を使う場合は、`vite-plus` と `@effect/tsgo` を揃えて更新してください。Vite+ 1.12.0（oxlint 1.99.0、tsrs 7.1.0）と `@effect/tsgo` 0.81.1 の組み合わせで動作を確認しています。
  - oxlint を単体で使う場合は、`oxlint` と `tsrs` を対応している版に固定し、`@effect/tsgo` と揃えて更新してください。
  - `oxlint-tsgolint` が残っていると、tsrs ではなくそちらが使われたり、版が対応していないというエラーで止まったりします。親ディレクトリの `node_modules` にあるものも対象です（リポジトリの中に git worktree を作っている場合など）。削除できないときは、`effect-tsgo --tsrs-lint vp check` のように `--tsrs-lint` を付けて実行してください。
- `@effect/vitest` の `it` などに対する `effecttsgo/unstable-api-usage` は、テストファイル（`*.test.*` / `*.spec.*`）では無効にしています。
- Promise の await し忘れは引き続き `no-floating-promises` が、Effect の実行し忘れは `effecttsgo/floating-effect` が検出します。

#### Effect と機能が重なるライブラリ

Effect あり版では、共有の禁止ライブラリに加えて次のものも禁止します（`warn`）。

| ライブラリ                | 代わりに使うもの                  |
| ------------------------- | --------------------------------- |
| `valibot`                 | Effect Schema                     |
| `pino` / `pino-pretty`    | Effect の Logger（`Effect.log*`） |
| `@nakanoaas/tagged-error` | `Schema.TaggedError`              |
| `@t3-oss/env-nextjs`      | `@nakanoaas/next-effect-env`      |

外したいときや追加したいときは、`rules` で上書きします。`effect: true` を忘れると、上の表のものは禁止されなくなります。

```ts
rules: {
  // 一部だけ外す（ほかのライブラリは paths / patterns で追加できます）
  "no-restricted-imports": restrictImports({ effect: true, allow: ["pino"] }),
  // Effect 向けの追加分をすべて外す
  // "no-restricted-imports": restrictImports(),
},
```

#### Effect あり版の tsconfig

TypeScript の Effect あり版（`typescript/effect` など）では、次の 3 点が追加されます。

- `compilerOptions.plugins` に `{ "name": "@effect/language-service", "diagnostics": false }` を追加します。診断は oxlint 側で出すため、エディターで二重に表示されないよう LSP 側の診断は切っています。
- エディターで Effect の LSP を TypeScript 7 と一緒に使う場合は、`effect-tsgo patch --typescript` で TypeScript 本体にパッチを当てる必要があります。対応している TypeScript のバージョンは `@effect/tsgo` によって決まっています（0.81.1 では 7.0.2 や 7.1.2 など）。oxlint の Effect ルールは TypeScript のバージョンに関係なく動きます。
- 同じプラグインの `brandedSchemaClasses` を `["Class", "Error", "Opaque"]` にします。`effecttsgo/schema-class-missing-brand` は、`_tag` で区別できない `Schema.Class` / `Schema.Error` / `Schema.Opaque` だけにブランドを求め、`Schema.TaggedClass` / `Schema.TaggedError` は対象にしません。oxlint もこの指定を `tsconfig.json` から読むので、Effect あり版の tsconfig を `extends` してください。`compilerOptions.plugins` を自分で書くと置き換わるため、その場合はこの指定も書きます。
- `exactOptionalPropertyTypes: true` を有効にします。Effect Schema の型が正確になります。ライブラリの型と相性が悪い場合は、プロジェクト側の `tsconfig.json` で `false` に上書きしてください。

```json
{
  "extends": "@yoshinani/style-guide/typescript/next-effect",
  "compilerOptions": {
    "exactOptionalPropertyTypes": false
  }
}
```

VSCodeでは、[Oxcの拡張機能](https://marketplace.visualstudio.com/items?itemName=oxc.oxc-vscode)（oxfmtと同じ拡張機能）で lint の結果が表示されます。保存時に自動修正する場合は、`.vscode/settings.json` に以下を追加します。

```jsonc
{
  "editor.codeActionsOnSave": {
    "source.fixAll.oxc": "explicit"
  }
}
```

## TypeScript

このスタイルガイドは複数の TypeScript 設定を提供しています。利用可能な設定は以下の通りです。

| 種類          | 設定パッケージ名                                  | Effect あり版                                            |
| ------------- | ------------------------------------------------- | -------------------------------------------------------- |
| base          | `@yoshinani/style-guide/typescript`               | `@yoshinani/style-guide/typescript/effect`               |
| next          | `@yoshinani/style-guide/typescript/next`          | `@yoshinani/style-guide/typescript/next-effect`          |
| react-library | `@yoshinani/style-guide/typescript/react-library` | `@yoshinani/style-guide/typescript/react-library-effect` |

Effect あり版の違いは[Effect-TS](#effect-ts)を参照してください。

共有 TypeScript 設定を使うには、`tsconfig.json` に以下のように記載します。

```json
{
  "extends": "@yoshinani/style-guide/typescript"
}
```

> [!NOTE]
> base 設定は `"types": []` を明示しています（TypeScript 6 以降の既定値と同じです）。そのため `@types/node` などのグローバルな型定義は自動では読み込まれません。必要な場合は利用側の `tsconfig.json` で指定してください。`next` などのほかの設定も同じです。

```json
{
  "extends": "@yoshinani/style-guide/typescript",
  "compilerOptions": {
    "types": ["node"]
  }
}
```

vitest の in-source testing（`import.meta.vitest`）を使う場合は、`types` に `vitest/importMeta`（Vite+ を使う場合は `vite-plus/test/importMeta`）を追加してください。

### TypeScript のバージョンについて

- TypeScript 6 / 7（ネイティブ実装）をサポートしています。TypeScript 5 には対応していません。各共有設定が両方のバージョンで有効であることを、`pnpm test:tsconfig`（7）と `pnpm verify:ts-versions`（6）で検証しています。
- 型情報を使う lint は tsrs（TypeScript 7 の型チェッカーを Rust に移植したもの）で動くため、プロジェクトに入れた TypeScript のバージョンには依存しません。

## commitlint

1. commitlintのインストール

```sh
pnpm add -D @commitlint/cli
```

2. `commitlint.config.mjs`を作成し以下のように記載します。

```js
export { default } from "@yoshinani/style-guide/commitlint"
```

3. コミット時のリントをする場合、huskyの設定をしてください。

```sh
pnpm add -D husky
```

`package.json`へスクリプトの追加。

```json
"scripts": {
  "prepare": "husky",
}
```

`.husky/commit-msg`を作成。

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

pnpm commitlint --edit "$1"
```

## CSpell

`.vscode/cspell.json`を作成し以下のように記載します。こうすることでVSCodeからCSpellの設定が読み込まれます。

```json
{
  "$schema": "https://raw.githubusercontent.com/streetsidesoftware/cspell/main/cspell.schema.json",
  "dictionaries": ["yoshinani"],
  "dictionaryDefinitions": [
    {
      "name": "yoshinani",
      "path": "../node_modules/@yoshinani/style-guide/cspell/words.txt",
      "addWords": false
    }
  ]
}
```

プロジェクトの推奨拡張機能として設定するために、`.vscode/extensions.json`を作成し、以下の内容を追加することをお勧めします。

```jsonc
{
  "recommendations": [
    "oxc.oxc-vscode",
    "streetsidesoftware.code-spell-checker"
  ]
}
```

## 例外的なスペルチェックの無効化方法

固有名詞やランダムな文字列を書き込む際に、例外的にスペルチェックを無効化できます。

```js
// 指定した行のチェックを無効化
const EXAMPLE_ID = "klfhasdflhadfasfa"  // cspell: disable-line

// 直下の行のチェックを無効化
// cspell: disable-next-line
const LONG_ID = "klajdsjffadsfafkdafjajlmmxrklermanwafwncocmoc4ezdxcasf"

// 指定範囲のチェックを無効化
// cspell: disable
const MULTI_LINE_TXT = `
a;kfjas;dklfjads
aklfdj;adsjf;lka
;kajkls;dfjal;f
`
// cspell: enable
```

[詳細なドキュメント](https://cspell.org/docs/Configuration/document-settings)

## CI上の設定

CSpellをCI上で実行する際は、GitHub Actionsに以下のような設定を追加します。

```yaml
name: 'Check spelling'
on:
  pull_request:
  push:

jobs:
  spellcheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: streetsidesoftware/cspell-action@v7
```

このときの設定は`.vscode/cspell.json`から暗黙的に読み込まれます。
