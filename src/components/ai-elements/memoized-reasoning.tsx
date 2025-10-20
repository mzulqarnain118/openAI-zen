"use client";

import { memo } from "react";
import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ai-elements/reasoning";

export const MemoizedReasoning = memo(
  ({
    messageId,
    index,
    part,
    isStreaming,
  }: {
    messageId: string;
    index: number;
    part: any;
    isStreaming: boolean;
  }) => (
    <Reasoning
      key={`${messageId}-${index}`}
      className="w-full"
      isStreaming={isStreaming}
      defaultOpen={false}
    >
      <ReasoningTrigger />
      <ReasoningContent>{part.text}</ReasoningContent>
    </Reasoning>
  )
);

MemoizedReasoning.displayName = "MemoizedReasoning";
