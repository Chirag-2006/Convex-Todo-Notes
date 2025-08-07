// convex/notes.ts
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getNotes = query(async ({ db }) => {
  return await db.query("notes").order("desc").collect();
});

export const createNote = mutation({
  args: { title: v.string(), content: v.string() },
  handler: async ({ db }, { title, content }) => {
    await db.insert("notes", { title, content });
  },
});

export const deleteNote = mutation({
  args: { id: v.id("notes") },
  handler: async ({ db }, { id }) => {
    await db.delete(id);
  },
});

export const updateNote = mutation({
  args: {
    id: v.id("notes"),
    title: v.string(),
    content: v.string(),
  },
  handler: async ({ db }, { id, title, content }) => {
    await db.patch(id, { title, content });
  },
});
