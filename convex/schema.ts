import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  todos: defineTable({
    text: v.string(),
    completed: v.boolean(),
    // createdAt: v.number(), // timestamp (Date.now())
  }),
  notes: defineTable({
    title: v.string(),
    content: v.string(),
  }),
});
