"use client";

import Chat from "@/components/ai-elements/chat";
import { useParams, useSearchParams } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { convertToUIMessages } from "@/lib/utils";
import { useQuery } from "convex/react";
import { Loader } from "@/components/ai-elements/loader";

export default function Page() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const initialMessage = searchParams.get("message");

  const initialMessages = useQuery(api.messages.getMessagesByChatId, {
    chatId: id as Id<"chats">,
  });

  if (initialMessages === undefined) {
    return (
      <div className="flex h-dvh items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader className="animate-spin" size={20} />
          <p className="text-primary/70">Loading chat...</p>
        </div>
      </div>
    );
  }

  const initialUIMessages = initialMessages
    ? convertToUIMessages(initialMessages)
    : [];

  return (
    <Chat
      id={id}
      initialUIMessages={initialUIMessages}
      initialMessage={initialMessage}
    />
  );
}
