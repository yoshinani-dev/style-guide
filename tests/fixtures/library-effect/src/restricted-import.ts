import { TaggedError } from "@nakanoaas/tagged-error"
import pino from "pino"
import * as v from "valibot"
import { z } from "zod"

export const libraries = [TaggedError, pino, v, z]
