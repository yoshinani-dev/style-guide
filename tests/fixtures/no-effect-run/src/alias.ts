import { Effect as E, Layer, ManagedRuntime as Runtime } from "effect"

export const one = E.runSync(E.succeed(1))
export const runtime = Runtime.make(Layer.empty)
