import * as Fx from "effect"
import * as Effect from "effect/Effect"

export const one = Fx.Effect.runSync(Fx.Effect.succeed(1))
export const runtime = Fx.ManagedRuntime.make(Fx.Layer.empty)
export const two = Effect.runSync(Effect.succeed(2))
