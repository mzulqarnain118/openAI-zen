"use client";

import { memo, useRef, useLayoutEffect } from "react";
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtSearchResult,
  ChainOfThoughtSearchResults,
  ChainOfThoughtStep,
} from "@/components/ai-elements/chain-of-thought";
import { MemoizedReasoning } from "./memoized-reasoning";
import {
  getToolIcon,
  getToolLabel,
  getStepStatus,
  getToolResult,
} from "./utils";

export const ChainThoughtBlock = memo(
  ({
    message,
    status,
    isLastMessage = false,
  }: {
    message: any;
    status: any;
    isLastMessage?: boolean;
  }) => {
    const contentRef = useRef<HTMLDivElement>(null);

    const chainSteps =
      message?.parts?.filter(
        (part: any) =>
          part && (part.type === "reasoning" || part.type?.startsWith("tool-"))
      ) || [];

    useLayoutEffect(() => {
      if (contentRef.current && chainSteps.length > 0) {
        contentRef.current.scrollTop = contentRef.current.scrollHeight;
      }
    });

    if (chainSteps.length === 0) return null;

    const isCurrentlyStreaming = status === "streaming" && isLastMessage;

    return (
      <div className="w-full">
        <div ref={contentRef} className="max-h-64 w-full overflow-y-scroll">
          <ChainOfThought defaultOpen={true} className="w-full">
            <ChainOfThoughtHeader>
              {status === "streaming"
                ? "Understanding User Query ..."
                : "Thought Process"}
            </ChainOfThoughtHeader>
            <ChainOfThoughtContent>
              {chainSteps.map((part: any, index: number) => {
                const isStreamingThis =
                  isCurrentlyStreaming && index === chainSteps.length - 1;

                if (part.type === "reasoning") {
                  return (
                    <div
                      key={`reasoning-${message.id}-${index}`}
                      className="w-full"
                    >
                      <MemoizedReasoning
                        messageId={message.id}
                        index={index}
                        part={part}
                        isStreaming={isStreamingThis}
                      />
                    </div>
                  );
                }

                if (part.type.startsWith("tool-")) {
                  return (
                    <ChainOfThoughtStep
                      key={part.toolCallId || `tool-${index}`}
                      icon={getToolIcon(part.type, part)}
                      label={getToolLabel(part)}
                      status={getStepStatus(part)}
                    >
                      <ChainOfThoughtSearchResults>
                        <ChainOfThoughtSearchResult>
                          {getToolResult(part)}
                        </ChainOfThoughtSearchResult>
                      </ChainOfThoughtSearchResults>
                    </ChainOfThoughtStep>
                  );
                }

                return null;
              })}
            </ChainOfThoughtContent>
          </ChainOfThought>
        </div>
      </div>
    );
  }
);

ChainThoughtBlock.displayName = "ChainThoughtBlock";
