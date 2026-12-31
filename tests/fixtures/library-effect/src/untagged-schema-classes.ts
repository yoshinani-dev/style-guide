import { Schema } from "effect"

export class User extends Schema.Class<User>("User")({ id: Schema.String }) {}

export class UserError extends Schema.Error<UserError>("UserError")({
  message: Schema.String,
}) {}

export class Company extends Schema.Opaque<Company>()(
  Schema.Struct({ id: Schema.String }),
) {}
