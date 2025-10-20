import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Save multiple messages to the database
 */
export const saveMessages = mutation({
  args: {
    messages: v.array(
      v.object({
        chatId: v.id("chats"),
        role: v.string(),
        parts: v.array(v.any()),
        attachments: v.array(v.any()),
        createdAt: v.number(),
      })
    ),
  },
  returns: v.array(v.id("messages")),
  handler: async (ctx, args) => {
    try {
      const messageIds = [];

      // Insert messages one by one (Convex doesn't have bulk insert like SQL)
      for (const message of args.messages) {
        const messageId = await ctx.db.insert("messages", {
          chatId: message.chatId,
          role: message.role,
          parts: message.parts,
          attachments: message.attachments,
          createdAt: message.createdAt,
        });
        messageIds.push(messageId);
      }

      return messageIds;
    } catch (error) {
      throw new Error("Failed to save messages");
    }
  },
});

/**
 * Get all messages for a specific chat, ordered by creation time
 */
export const getMessagesByChatId = query({
  args: {
    chatId: v.id("chats"),
  },
  returns: v.array(
    v.object({
      _id: v.id("messages"),
      _creationTime: v.number(),
      chatId: v.id("chats"),
      role: v.string(),
      parts: v.array(v.any()),
      attachments: v.array(v.any()),
      createdAt: v.number(),
    })
  ),
  handler: async (ctx, args) => {
    try {
      const messages = await ctx.db
        .query("messages")
        .withIndex("by_chatId_createdAt", q => q.eq("chatId", args.chatId))
        .order("asc")
        .collect();

      return messages;
    } catch (error) {
      throw new Error("Failed to get messages by chat id");
    }
  },
});

/**
 * Save a single message to the database
 */
export const saveMessage = mutation({
  args: {
    chatId: v.id("chats"),
    role: v.string(),
    parts: v.array(v.any()),
    attachments: v.array(v.any()),
    createdAt: v.optional(v.number()),
  },
  returns: v.id("messages"),
  handler: async (ctx, args) => {
    try {
      const messageId = await ctx.db.insert("messages", {
        chatId: args.chatId,
        role: args.role,
        parts: args.parts,
        attachments: args.attachments,
        createdAt: args.createdAt ?? Date.now(),
      });

      return messageId;
    } catch (error) {
      throw new Error("Failed to save message");
    }
  },
});

/**
 * Delete all messages for a specific chat
 */
export const deleteMessagesByChatId = mutation({
  args: {
    chatId: v.id("chats"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    try {
      const messages = await ctx.db
        .query("messages")
        .withIndex("by_chatId", q => q.eq("chatId", args.chatId))
        .collect();

      // Delete all messages for this chat
      for (const message of messages) {
        await ctx.db.delete(message._id);
      }

      return null;
    } catch (error) {
      throw new Error("Failed to delete messages by chat id");
    }
  },
});
