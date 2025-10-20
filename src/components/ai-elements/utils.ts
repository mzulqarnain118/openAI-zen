import {
  Clock,
  ScanSearchIcon,
  SearchCheck,
  ArrowBigDownDashIcon,
  TextSearchIcon,
  AudioLinesIcon,
  Check,
} from "lucide-react";

export const getToolIcon = (toolType: string, part?: any) => {
  const toolKey = String(toolType).slice(5);
  const isComplete = part?.state === "output-available";

  switch (toolKey) {
    case "searchQuranVerses":
      return isComplete ? SearchCheck : ScanSearchIcon;
    case "getVerseInfo":
      return isComplete ? ArrowBigDownDashIcon : TextSearchIcon;
    case "getRecitationByAyahTool":
      return isComplete ? AudioLinesIcon : ScanSearchIcon;
    default:
      return isComplete ? Check : Clock;
  }
};

export const getToolLabel = (part: any) => {
  if (!part) return "Processing...";
  const toolKey = String(part.type).slice(5);

  if (toolKey === "searchQuranVerses") {
    if (part?.state === "output-available" && part?.output?.verses) {
      return `Found ${part.output.verses.length} verses${part?.input?.query ? ` about "${part.input.query}"` : ""}`;
    }
    return part?.input?.query
      ? `Searching the Quran for: "${part.input.query}"`
      : "Searching Quran Verses...";
  }

  if (toolKey === "getVerseInfo") {
    if (part?.state === "output-available" && part?.output) {
      return `Retrieved verse: ${part?.output?.verseReference || part?.input?.verseRef}`;
    }
    return part?.input?.verseRef
      ? `Looking up verse: ${part.input.verseRef}`
      : "Getting Verse Information...";
  }

  if (toolKey === "getRecitationByAyah") {
    if (part?.state === "output-available" && part?.output) {
      return `Retrieved audio recitation for: ${part.output.ayahKey}`;
    }
    return part?.input?.ayahKey
      ? `Getting audio recitation for: ${part.input.ayahKey}`
      : "Getting Audio Recitation...";
  }

  if (part?.state === "output-available") {
    return `Completed: ${toolKey}`;
  }
  return `Running: ${toolKey}...`;
};

export const getToolResult = (part: any) => {
  if (!part || part.state !== "output-available" || !part.output) {
    const toolKey = part ? String(part.type).slice(5) : "";
    switch (toolKey) {
      case "searchQuranVerses":
        return "Searching through the Holy Quran...";
      case "getVerseInfo":
        return "Looking up verse information...";
      case "getRecitationByAyah":
        return "Retrieving audio recitation...";
      default:
        return "Processing...";
    }
  }

  if (part.output.verses) {
    const count = part.output.verses.length;
    if (count === 0) return "No verses found matching your search";
    if (count === 1) return "Found 1 relevant verse";
    if (count <= 5) return `Found ${count} relevant verses`;
    if (count <= 10) return `Discovered ${count} verses for you`;
    return `Found ${count} verses - rich content awaits!`;
  }

  if (part.output.text && part.output.verseReference) {
    return `Retrieved: ${part.output.verseReference}`;
  }

  if (part.output.surahName) {
    return `Retrieved Surah: ${part.output.surahName}`;
  }

  if (part.output.audioFiles) {
    const count = part.output.audioFiles.length;
    return `Retrieved ${count} audio file${count !== 1 ? "s" : ""} for ayah ${part.output.ayahKey}`;
  }

  if (part.output.count !== undefined) {
    return `Found ${part.output.count} results`;
  }

  if (part.output.error) {
    return `Error: ${part.output.error}`;
  }

  return "Task completed successfully";
};

export const getStepStatus = (part: any): "complete" | "active" | "pending" => {
  if (!part) return "pending";
  if (part.state === "output-available") return "complete";
  if (part.state === "input-available" || part.state === "input-streaming")
    return "active";
  return "pending";
};
