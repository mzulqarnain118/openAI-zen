"use client";

import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import { Loader } from "../ai-elements/loader";
import { useState } from "react";
import { Button } from "../ui/button";
import { PlusIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export function NewChat() {
  const router = useRouter();
  const createChat = useMutation(api.chats.createChat);
  const [isCreating, setIsCreating] = useState(false);

  const handleNewChat = async () => {
    try {
      setIsCreating(true);

      const chatId = await createChat({
        title: "New Chat",
        visibility: "private",
      });

      setIsCreating(false);
      router.push(`/chat/${chatId}`);
    } catch (error) {
      console.error("Error creating chat:", error);
      setIsCreating(false);
    }
  };

  return (
    <div className="my-2 p-2">
      <Button
        variant={"default"}
        onClick={handleNewChat}
        disabled={isCreating}
        className="w-full cursor-pointer p-1"
      >
        {isCreating ? (
          <>
            <Loader />
            <span className="ml-2 font-medium">Creating...</span>
          </>
        ) : (
          <>
            <PlusIcon className="mr-2 h-4 w-4" />
            <span className="font-medium">New Chat</span>
          </>
        )}
      </Button>
    </div>
  );
}
