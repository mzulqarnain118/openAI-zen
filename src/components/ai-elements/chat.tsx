"use client";

import { UIMessage, useChat } from "@ai-sdk/react";
import { useState, useEffect, useRef } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "./conversation";
import { Loader, OrbitIcon, ArrowUp } from "lucide-react";
import { Message, MessageContent } from "./message";
import { TextShimmer } from "../ui/text-shimmer";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "./prompt-input";
import { ChainThoughtBlock } from "./chain-of-thought-block";
import { ResponseBlock } from "./response-block";
import { DefaultChatTransport } from "ai";

export default function Chat({
  id,
  initialUIMessages,
  initialMessage,
}: {
  id: string | undefined;
  initialUIMessages: UIMessage[];
  initialMessage?: string | null;
}) {
  const {
    messages,
    setMessages,
    sendMessage,
    status,
    stop,
    regenerate,
    resumeStream,
  } = useChat<UIMessage>({
    id,
    messages: initialUIMessages,
    // resume: true,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      //   fetch: fetchWithErrorHandlers,
      prepareSendMessagesRequest(request) {
        return {
          body: {
            chatId: id,
            message: request.messages.at(-1),
          },
        };
      },
    }),
    onData: dataPart => {
      // setDataStream((ds) => (ds ? [...ds, dataPart] : []));
      // if (dataPart.type === 'data-usage') {
      //   setUsage(dataPart.data);
      // }
    },
    onFinish: () => {
      // mutate(unstable_serialize(getChatHistoryPaginationKey));
    },
    onError: error => {},
  });

  const [input, setInput] = useState("");
  const hasInitialMessageSent = useRef(false);

  useEffect(() => {
    if (initialMessage && !hasInitialMessageSent.current) {
      hasInitialMessageSent.current = true;
      sendMessage({ text: initialMessage });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMessage]);

  if (!id) {
    return (
      <div className="flex h-dvh items-center justify-center">
        <p className="text-primary/70">Chat ID is missing.</p>
      </div>
    );
  }

  const handleSubmit = () => {
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="overscroll-behavior-contain bg-background relative flex h-dvh min-w-0 touch-pan-y flex-col">
      <Conversation>
        <ConversationContent className="mx-4 pb-32 sm:mx-8 md:mx-16 lg:mx-24 xl:mx-32">
          {messages.length === 0 && (
            <div className="flex flex-col items-center py-12 text-center">
              <OrbitIcon size={24} className="text-primary" />
              <p className="mb-2 text-lg">Start a conversation</p>
              <p className="text-primary/70 max-w-md text-sm">
                Ask about forgiveness, patience, guidance, or any topic
                you&apos;d like to explore through the Quran.
              </p>
            </div>
          )}
          {messages.map((message, index) => {
            return message.role === "user" ? (
              <Message from={message.role} key={message.id}>
                <MessageContent>
                  <div className="w-full space-y-4">
                    <ChainThoughtBlock
                      message={message}
                      status={status}
                      isLastMessage={index === messages.length - 1}
                    />
                    <ResponseBlock message={message} />
                  </div>
                </MessageContent>
              </Message>
            ) : (
              <Message from={message.role} key={message.id}>
                <div className="w-full space-y-4">
                  <ChainThoughtBlock
                    message={message}
                    status={status}
                    isLastMessage={index === messages.length - 1}
                  />
                  <ResponseBlock message={message} />
                </div>
              </Message>
            );
          })}
          {status === "submitted" && (
            <Message from="assistant" key="loading">
              <MessageContent>
                <div className="flex items-center justify-center space-x-4">
                  <Loader />
                  <TextShimmer duration={0.6} spread={2.5}>
                    Thinking....
                  </TextShimmer>
                </div>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>
      <div className="absolute right-0 bottom-0 left-0 z-50 flex justify-center px-4">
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
                disabled={!input && !status}
                status={status}
              >
                <ArrowUp className="size-4" />
              </PromptInputSubmit>
            </div>
          </PromptInput>
        </div>
      </div>
    </div>
  );
}
