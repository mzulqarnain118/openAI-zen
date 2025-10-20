import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Doc } from "@/convex/_generated/dataModel";
import { UIMessage } from "ai";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToUIMessages(
  messages: Doc<"messages">[] | undefined
): UIMessage[] {
  if (!messages) return [];
  return messages.map(message => ({
    id: message._id,
    role: message.role as "user" | "assistant" | "system",
    parts: message.parts,
    metadata: {
      createdAt: message.createdAt,
    },
  }));
}
