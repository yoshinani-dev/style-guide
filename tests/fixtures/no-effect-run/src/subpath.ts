import { runSync, runPromise as run, succeed } from "effect/Effect"
import { make } from "effect/ManagedRuntime"

export const values = [runSync(succeed(1)), run, make]
