"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Suggestions, Suggestion } from "@/components/ai-elements/suggestion";
import { ArrowUp, Loader2 } from "lucide-react";

const chatSuggestions = [
  "What does the Quran say about patience?",
  "How can I find peace in difficult times?",
  "Guide me through morning dhikr",
];

export default function ChatPage() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createChatMutation = useMutation(api.chats.createChat);

  const createChatAndNavigate = async (message: string) => {
    if (!message.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const chatId = await createChatMutation({ title: "New Chat" });
      const params = new URLSearchParams({ message });
      router.push(`/chat/${chatId}?${params.toString()}`);
    } catch (error) {
      console.error("Error creating chat:", error);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => createChatAndNavigate(input);

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    createChatAndNavigate(suggestion);
  };

  return (
    <div className="overscroll-behavior-contain bg-background relative flex h-dvh min-w-0 touch-pan-y flex-col">
      <header className="border-b p-4">
        <SidebarTrigger />
      </header>

      <div className="flex-1">
        <div className="flex h-full flex-col items-center justify-center px-4 text-center">
          <div className="mx-auto w-full max-w-2xl space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold">Welcome to Zen Chat</h1>
              <p className="text-muted-foreground text-lg">
                Your serene AI companion for profound conversations and
                spiritual guidance
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 left-0 z-50 flex flex-col justify-center px-4">
        <div className="mx-auto mb-4 w-full max-w-4xl">
          <Suggestions>
            {chatSuggestions.map(suggestion => (
              <Suggestion
                key={suggestion}
                suggestion={suggestion}
                onClick={handleSuggestionClick}
                disabled={isSubmitting}
              />
            ))}
          </Suggestions>
        </div>

        <div className="mx-auto w-full max-w-5xl">
          <PromptInput
            className="pointer-events-auto rounded-xl rounded-b-none"
            onSubmit={handleSubmit}
          >
            <div className="m-1 flex items-center gap-2 p-2">
              <div className="flex-1">
                <PromptInputTextarea
                  onChange={e => setInput(e.currentTarget.value)}
                  value={input}
                  placeholder="Ask about forgiveness, patience, guidance, or any topic..."
                />
              </div>
              <PromptInputSubmit
                className="shrink-0"
                disabled={!input || isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <ArrowUp className="size-4" />
                )}
              </PromptInputSubmit>
            </div>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
