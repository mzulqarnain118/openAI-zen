"use client";

import { Response } from "@/components/ai-elements/response";
import { AudioPlayerInline } from "./audio-player-inline";

export const ResponseBlock = ({ message }: { message: any }) => {
  if (!message || !message.parts) return null;

  const textParts = message.parts.filter(
    (part: any) => part && part.type === "text"
  );
  const toolParts = message.parts.filter(
    (part: any) => part && part.type?.startsWith("tool-")
  );

  const recitationTools = toolParts.filter(
    (part: any) =>
      part &&
      part.type === "tool-getRecitationByAyahTool" &&
      part.state === "output-available" &&
      part.output
  );

  // Track which tools have been used
  const usedTools = new Set();

  // Process text parts and split by audio markers
  const processedParts: Array<{ text: string; ayahKey: string | null }> = [];

  textParts.forEach((part: any) => {
    if (!part || !part.text) return;
    const text = part.text;
    const markerRegex = /\[PLAY_AUDIO:([^\]]+)\]/g;
    let lastIndex = 0;
    let match;

    while ((match = markerRegex.exec(text)) !== null) {
      // Add text before the marker
      const textBefore = text.slice(lastIndex, match.index).trim();
      if (textBefore) {
        processedParts.push({ text: textBefore, ayahKey: null });
      }

      // Add the marker
      processedParts.push({ text: "", ayahKey: match[1] });

      lastIndex = markerRegex.lastIndex;
    }

    // Add remaining text after last marker
    const remainingText = text.slice(lastIndex).trim();
    if (remainingText) {
      processedParts.push({ text: remainingText, ayahKey: null });
    }
  });

  return (
    <div className="w-full space-y-2">
      {processedParts.map((part, index: number) => {
        // Find matching recitation tool for this ayah that hasn't been used yet
        const matchingRecitationTool = part.ayahKey
          ? recitationTools.find(
              (tool: any) =>
                tool.output?.ayahKey === part.ayahKey &&
                !usedTools.has(tool.toolCallId || tool.id)
            )
          : null;

        // Mark this tool as used
        if (matchingRecitationTool) {
          usedTools.add(
            matchingRecitationTool.toolCallId || matchingRecitationTool.id
          );
        }

        return (
          <div key={`processed-${index}`} className="space-y-2">
            {part.text && <Response className="w-full">{part.text}</Response>}
            {matchingRecitationTool && (
              <AudioPlayerInline recitationTool={matchingRecitationTool} />
            )}
          </div>
        );
      })}
    </div>
  );
};
