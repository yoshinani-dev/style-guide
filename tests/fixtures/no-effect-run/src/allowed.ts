import { Effect, Layer, type ManagedRuntime } from "effect"

// 作った runtime での実行と、effect と関係のない同名のメソッドは対象にしない
export const run = (runtime: ManagedRuntime.ManagedRuntime<never, never>) =>
  runtime.runPromise(Effect.succeed(1))
const job = { runSync: () => 1, make: () => 2 }
export const values = [job.runSync(), job.make(), Layer.empty]
