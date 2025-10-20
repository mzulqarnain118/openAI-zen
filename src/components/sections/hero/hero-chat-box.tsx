"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextEffect } from "@/components/ui/text-effect";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

const placeholderSuggestions = [
  "What does the Quran say about patience?",
  "Help me understand Surah Al-Fatiha",
  "How can I find peace in difficult times?",
  "Explain the concept of Tawakkul",
];

export default function HeroChatBox() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const currentUser = useQuery(api.auth.getCurrentUser);
  const createChatMutation = useMutation(api.chats.createChat);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder(prev => (prev + 1) % placeholderSuggestions.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      if (currentUser === undefined) {
        setIsSubmitting(false);
        return;
      }

      if (currentUser === null) {
        localStorage.setItem("pendingMessage", inputValue);
        router.push("/auth/signin?redirect=chat");
        return;
      }

      const chatId = await createChatMutation({
        title: "New Chat",
      });

      const params = new URLSearchParams();
      params.set("message", inputValue);
      router.push(`/chat/${chatId}?${params.toString()}`);
    } catch (error) {
      console.error("Error creating chat:", error);
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="mx-auto mt-12 w-full max-w-3xl md:mt-36">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative rounded-2xl border border-black/10 bg-white/40 backdrop-blur-sm transition-colors hover:border-black/15">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isSubmitting}
              className="min-h-[160px] w-full resize-none rounded-2xl border-none bg-transparent px-6 py-5 pr-16 text-base text-black outline-none placeholder:text-transparent focus:ring-0 md:h-[200px]"
              rows={1}
            />
            {!inputValue && (
              <div className="pointer-events-none absolute top-5 left-6">
                <TextEffect
                  key={currentPlaceholder}
                  per="word"
                  preset="fade"
                  className="text-md text-black/80 md:text-lg"
                  speedReveal={1.5}
                >
                  {placeholderSuggestions[currentPlaceholder]}
                </TextEffect>
              </div>
            )}
          </div>
          <div className="absolute right-4 bottom-4">
            <Button
              type="submit"
              size="icon"
              disabled={
                isSubmitting || !inputValue.trim() || currentUser === undefined
              }
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg backdrop-blur-sm"
            >
              {isSubmitting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <ArrowUp className="size-4" />
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
