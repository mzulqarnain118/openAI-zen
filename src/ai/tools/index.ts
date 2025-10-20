export { searchQuranVerses } from "./searchQuranVerses";
export { getVerseInfo } from "./getVerseInfo";
export { getRecitationByAyahTool } from "./getRecitationByAyah";

export const quranTools = {
  searchQuranVerses:
    "Uses AI analysis to identify and return the most relevant Quran verse references for a given user query, formatted as an array of 'surah:ayah' strings",
  getVerseInfo:
    "Retrieves comprehensive information about a specific Quran verse, including Arabic text, word-by-word breakdown with English translations and transliterations, and metadata such as surah number, ayah number, juz, hizb, and page numbers",
  getRecitationByAyahTool:
    "Retrieves audio recitation files for a specific Quran verse (ayah), including metadata such as duration, format, and audio segments",
} as const;

export type QuranToolName = keyof typeof quranTools;
