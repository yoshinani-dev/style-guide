import { Schema } from "effect"

export class Todo extends Schema.TaggedClass<Todo>()("Todo", {
  id: Schema.String,
}) {}

export class TodoNotFound extends Schema.TaggedError<TodoNotFound>()(
  "TodoNotFound",
  { message: Schema.String },
) {}
