import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  numbers: defineTable({
    id: v.number(),
    number: v.number(),
  }),

  chats: defineTable({
    createdAt: v.number(),
    title: v.string(),
    visibility: v.union(v.literal("public"), v.literal("private")),
    user: v.string(),
  })
    .index("by_visibility", ["visibility"])
    .index("by_createdAt", ["createdAt"])
    .index("by_user", ["user"]),

  messages: defineTable({
    chatId: v.id("chats"),
    role: v.string(),
    parts: v.array(v.any()), // JSON array for message parts
    attachments: v.array(v.any()), // JSON array for attachments
    createdAt: v.number(),
  })
    .index("by_chatId", ["chatId"])
    .index("by_createdAt", ["createdAt"])
    .index("by_chatId_createdAt", ["chatId", "createdAt"]),

  streams: defineTable({
    chatId: v.id("chats"),
    createdAt: v.number(),
  })
    .index("by_chatId", ["chatId"])
    .index("by_createdAt", ["createdAt"]),
});
