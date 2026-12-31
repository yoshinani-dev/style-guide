/**
 * oxlint 本体にないルールを補う JS プラグイン。
 *
 * - require-description: ルールの無効化コメントに理由（`-- 理由`）を書かせる。
 *   eslint-disable に加えて oxlint-disable も対象にする。
 * - no-enum: TypeScript の enum を禁止する。
 * - no-effect-run: Effect の実行と ManagedRuntime の作成を禁止する。実行してよい場所は
 *   プロジェクトごとに違うため、共有設定では有効にせず、利用者が対象のファイルを決めて使う。
 */

import type { ESTree, Plugin } from "@oxlint/plugins"

const DIRECTIVE_PATTERN =
  /^\s*((?:eslint|oxlint)-(?:disable|enable|disable-line|disable-next-line))(?:\s|$)/u

// ESLint と同じく、2 つ以上のハイフンを空白で挟んだ後ろを理由とみなす
const DESCRIPTION_PATTERN = /\s-{2,}\s+\S/u

const EFFECT_RUN_PATTERN = /^run(?:Promise|Sync|Fork|Callback)/u

const EFFECT_RUN_MESSAGE =
  "Effect の実行は、決められた場所の runtime で行ってください。"
const MANAGED_RUNTIME_MESSAGE =
  "ManagedRuntime は、決められた場所で作ってください。"

type EffectModule = "Effect" | "ManagedRuntime"

/** モジュールのメンバーが、実行または runtime の作成にあたるか */
const isEffectRun = (module: EffectModule, member: string) =>
  module === "Effect" ? EFFECT_RUN_PATTERN.test(member) : member === "make"

/** `a.b` の `b` */
const memberName = (node: ESTree.MemberExpression) =>
  !node.computed && node.property.type === "Identifier"
    ? node.property.name
    : undefined

const isEffectModule = (name: string): name is EffectModule =>
  name === "Effect" || name === "ManagedRuntime"

const plugin: Plugin = {
  meta: { name: "yoshinani" },
  rules: {
    "require-description": {
      meta: {
        type: "suggestion",
        docs: {
          description: "ルールの無効化コメントに理由を書くことを求める",
        },
      },
      create(context) {
        for (const comment of context.sourceCode.getAllComments()) {
          const directive = DIRECTIVE_PATTERN.exec(comment.value)?.[1]
          if (directive === undefined) continue
          if (DESCRIPTION_PATTERN.test(comment.value)) continue
          context.report({
            node: comment,
            message: `${directive} コメントには理由を添えてください（例: // ${directive} rule-name -- 理由）。`,
          })
        }
        return {}
      },
    },
    "no-enum": {
      meta: {
        type: "suggestion",
        docs: {
          description: "TypeScript の enum を禁止する",
        },
      },
      create(context) {
        return {
          TSEnumDeclaration(node) {
            context.report({
              node,
              message:
                "TSのenumには様々な問題があります。enum as constを使用してください。",
            })
          },
        }
      },
    },
    "no-effect-run": {
      meta: {
        type: "problem",
        docs: {
          description: "Effect の実行と ManagedRuntime の作成を禁止する",
        },
        schema: [
          {
            type: "object",
            properties: {
              runMessage: { type: "string" },
              runtimeMessage: { type: "string" },
            },
            additionalProperties: false,
          },
        ],
      },
      create(context) {
        const options = (context.options[0] ?? {}) as {
          runMessage?: string
          runtimeMessage?: string
        }
        const messages = {
          Effect: options.runMessage ?? EFFECT_RUN_MESSAGE,
          ManagedRuntime: options.runtimeMessage ?? MANAGED_RUNTIME_MESSAGE,
        }
        // ファイル内での名前 → effect のモジュール（別名の import も追う）
        const modules = new Map<string, EffectModule>()
        // `import * as E from "effect"` の名前
        const roots = new Set<string>()

        return {
          ImportDeclaration(node) {
            if (node.importKind === "type") return
            const source = node.source.value
            const subpath = source.startsWith("effect/")
              ? source.slice("effect/".length)
              : undefined
            if (source !== "effect" && !isEffectModule(subpath ?? "")) return

            for (const specifier of node.specifiers) {
              const local = specifier.local.name
              if (specifier.type === "ImportNamespaceSpecifier") {
                if (subpath === undefined) roots.add(local)
                else if (isEffectModule(subpath)) modules.set(local, subpath)
                continue
              }
              if (specifier.type !== "ImportSpecifier") continue
              if (specifier.importKind === "type") continue
              const imported =
                specifier.imported.type === "Identifier"
                  ? specifier.imported.name
                  : specifier.imported.value
              if (subpath === undefined) {
                if (isEffectModule(imported)) modules.set(local, imported)
              } else if (
                isEffectModule(subpath) &&
                isEffectRun(subpath, imported)
              ) {
                context.report({ node: specifier, message: messages[subpath] })
              }
            }
          },
          MemberExpression(node) {
            const member = memberName(node)
            if (member === undefined) return
            const { object } = node
            let module: EffectModule | undefined
            if (object.type === "Identifier") {
              module = modules.get(object.name)
            } else if (
              object.type === "MemberExpression" &&
              object.object.type === "Identifier" &&
              roots.has(object.object.name)
            ) {
              const name = memberName(object) ?? ""
              if (isEffectModule(name)) module = name
            }
            if (module === undefined || !isEffectRun(module, member)) return
            context.report({ node, message: messages[module] })
          },
        }
      },
    },
  },
}

export default plugin
