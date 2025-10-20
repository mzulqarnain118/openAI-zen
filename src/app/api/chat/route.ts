import {
  Experimental_Agent as Agent,
  convertToModelMessages,
  gateway,
  generateText,
  stepCountIs,
  UIMessage,
} from "ai";
import {
  searchQuranVerses,
  getVerseInfo,
  getRecitationByAyahTool,
} from "@/ai/tools";
import { mainAgentSystemPrompt } from "@/ai/prompts/mainAgentPrompt";
import { titleGenerationSystemPrompt } from "@/ai/prompts/titleGenerationPrompt";

import { fetchMutation, fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { convertToUIMessages } from "@/lib/utils";
import { getToken } from "@/lib/auth-server";

export async function generateTitleFromUserMessage({
  message,
}: {
  message: UIMessage;
}) {
  const { text: title } = await generateText({
    model: "google/gemini-2.5-flash-lite",
    system: titleGenerationSystemPrompt,
    prompt: JSON.stringify(message),
  });
  return title;
}

const myAgent = new Agent({
  model: gateway("google/gemini-2.5-flash"),
  system: mainAgentSystemPrompt,
  tools: {
    searchQuranVerses,
    getVerseInfo,
    getRecitationByAyahTool,
  },
  stopWhen: stepCountIs(12),
});

export async function POST(request: Request) {
  const { chatId, message } = await request.json();

  const token = await getToken();
  if (!token) {
    return new Response("Unauthorized", { status: 401 });
  }

  const chat = await fetchQuery(api.chats.getChatById, { chatId }, { token });
  if (!chat) {
    return new Response("Chat not found", { status: 404 });
  }

  const messagesFromDb = await fetchQuery(
    api.messages.getMessagesByChatId,
    {
      chatId: chat._id,
    },
    { token }
  );

  await fetchMutation(api.messages.saveMessages, {
    messages: [
      {
        chatId: chat._id,
        role: "user",
        parts: message.parts,
        attachments: [],
        createdAt: Date.now(),
      },
    ],
  });

  if (chat.title === "New Chat") {
    (async () => {
      try {
        const title = await generateTitleFromUserMessage({ message });
        await fetchMutation(
          api.chats.updateChatTitle,
          { chatId: chat._id, title },
          { token }
        );
      } catch (error) {
        console.error("Failed to update title:", error);
      }
    })();
  }

  const UIMessages = [...convertToUIMessages(messagesFromDb), message];

  const result = myAgent.stream({
    messages: convertToModelMessages(UIMessages || []),
    providerOptions: {
      google: {
        thinkingConfig: {
          thinkingBudget: 4096,
          includeThoughts: true,
        },
      },
    },
  });

  return result.toUIMessageStreamResponse({
    onFinish: async data => {
      const message = data.messages.map(msg => ({
        chatId: chat?._id,
        role: msg.role,
        parts: msg.parts,
        attachments: [],
        createdAt: Date.now(),
      }));

      await fetchMutation(api.messages.saveMessages, { messages: message });
    },
  });
}
