import { Context, Effect } from "effect"

export const sync = Effect.runSync(Effect.succeed(1))
export const exit = () => Effect.runPromiseExit(Effect.succeed(1))
export const run = Effect.runPromise
export const withServices = Effect.runForkWith(Context.empty())
