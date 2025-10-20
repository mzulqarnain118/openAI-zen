import { Id } from "./_generated/dataModel";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Create a new chat with a default title and user ID
 */
export const createChat = mutation({
  args: {
    title: v.string(),
    visibility: v.optional(v.union(v.literal("public"), v.literal("private"))),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity.email) {
      return new Error("Not Authenticated");
    }

    const chatId = await ctx.db.insert("chats", {
      user: identity.email,
      title: args.title,
      visibility: args.visibility ?? "private",
      createdAt: Date.now(),
    });

    return chatId;
  },
});

/**
 * Get a chat by its ID
 */
export const getChatById = query({
  args: {
    chatId: v.string(),
  },
  handler: async (ctx, args) => {
    // const identity = await ctx.auth.getUserIdentity();

    // if (!identity || !identity.email) {
    //   return null;
    // }
    const chat = await ctx.db.get(args.chatId as Id<"chats">);

    // if (!chat || chat.user !== identity.email) {
    //   return null;
    // }

    return chat;
  },
});

/**
 * Update chat title
 */
export const updateChatTitle = mutation({
  args: {
    chatId: v.id("chats"),
    title: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.chatId, {
      title: args.title,
    });
    return null;
  },
});

/**
 * Delete a chat
 */
export const deleteChat = mutation({
  args: {
    chatId: v.id("chats"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    await ctx.db.delete(args.chatId);
    return null;
  },
});

/**
 * List all chats for the authenticated user
 */
export const listUserChats = query({
  handler: async ctx => {
    const identity = await ctx.auth.getUserIdentity();

    if (!identity || !identity.email) {
      return [];
    }

    const chats = await ctx.db
      .query("chats")
      .filter(q => q.eq(q.field("user"), identity.email))
      .order("desc")
      .collect();

    return chats;
  },
});
